import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client & Groq Key
const GROQ_API_KEY = process.env.GROQ_API_KEY || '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';
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper for Groq API
async function callGroqAi(
  systemInstruction: string,
  userContent: string,
  jsonMode: boolean = false,
  customKey?: string
) {
  const keyToUse = (customKey && customKey.trim()) ? customKey.trim() : GROQ_API_KEY;
  if (!keyToUse) {
    throw new Error("Chưa cấu hình Groq API Key.");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${keyToUse}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: userContent },
      ],
      temperature: 0.7,
      max_tokens: 450,
      ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Groq API Error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "";
  return text;
}

// Helper to create Gemini client dynamically or use default
function getGeminiClient(customKey?: string) {
  const key = customKey && customKey.trim() ? customKey.trim() : (process.env.GEMINI_API_KEY || '');
  if (!key) {
    throw new Error('Chưa tìm thấy GEMINI_API_KEY. Vui lòng cấu hình API Key.');
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// AI Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { messages, userPrompt, language, customApiKey } = req.body;
  const isVi = language !== 'en';

  const systemInstruction = isVi
    ? `Bạn là "Trợ lý Tâm lý AI Jabsy" thuộc ứng dụng Jabsychologist (Sàng lọc DSM-5).

QUY TẮC PHẢN HỒI BẮT BUỘC:
1. NGÔN NGỮ: BẮT BUỘC trả lời hoàn toàn bằng TIẾNG VIỆT (trừ khi người dùng viết tin nhắn hoàn toàn bằng tiếng Anh).
2. NGẮN GỌN & CÔ ĐỌNG: Trả lời ngắn, tập trung, đi thẳng vào trọng tâm (tối đa 2 - 3 đoạn ngắn, từ 100 - 150 từ). Tránh viết quá dài dòng.
3. THẤU CẢM & ẤM ÁP: Lắng nghe, động viên dịu dàng, chân thành, mang lại cảm giác an tâm.
4. LƯU Ý Y KHÓA: Nếu cần thiết, thêm 1 câu nhắc nhở ngắn ở cuối rằng bạn là AI hỗ trợ tham khảo, không thay thế chẩn đoán của bác sĩ tâm thần.`
    : `You are the "Jabsy AI Psychological Assistant" for the Jabsychologist DSM-5 app.

MANDATORY RESPONSE RULES:
1. STRICT LANGUAGE REQUIREMENT: You MUST answer EXCLUSIVELY in ENGLISH. NEVER respond in Vietnamese under any circumstances when language mode is English or when user messages are in English.
2. CONCISE & BRIEF: Keep responses short, focused, and directly to the point (max 2-3 short paragraphs, around 100 - 150 words). Avoid overly long or wordy responses.
3. EMPATHETIC & WARM: Be gentle, supportive, and compassionate so the user feels heard and comforted immediately.
4. SIMPLE GUIDANCE: If suggesting exercises (breathing, mindfulness), give only 2-3 quick actionable steps.
5. SHORT DISCLAIMER: Keep any medical disclaimer to 1 brief closing sentence at the end.`;

  let promptText = "";
  const userRole = isVi ? 'Người dùng' : 'User';
  const aiRole = isVi ? 'Trợ lý AI' : 'AI Assistant';

  if (Array.isArray(messages) && messages.length > 0) {
    promptText = messages
      .map((m: any) => `${m.sender === 'user' ? userRole : aiRole}: ${m.text}`)
      .join('\n');
    if (userPrompt) {
      promptText += `\n${userRole}: ${userPrompt}`;
    }
  } else {
    promptText = userPrompt || (isVi ? "Xin chào trợ lý AI" : "Hello AI assistant");
  }

  // Explicit directive appended to prompt
  if (!isVi) {
    promptText += `\n\n[SYSTEM DIRECTIVE: Output language must be strictly ENGLISH.]`;
  } else {
    promptText += `\n\n[CHỈ THỊ HỆ THỐNG: Trả lời hoàn toàn bằng TIẾNG VIỆT.]`;
  }

  // 1. Try Groq API (Primary)
  try {
    const isCustomGroqKey = customApiKey && customApiKey.trim().startsWith('gsk_');
    const groqKeyToUse = isCustomGroqKey ? customApiKey.trim() : GROQ_API_KEY;

    if (groqKeyToUse) {
      const groqResponse = await callGroqAi(systemInstruction, promptText, false, groqKeyToUse);
      if (groqResponse && groqResponse.trim()) {
        return res.json({ text: groqResponse, isAiGenerated: true, provider: 'groq' });
      }
    }
  } catch (groqErr: any) {
    console.log("Groq API notice:", groqErr?.message || groqErr);
  }

  // 2. Try Gemini API (Secondary)
  try {
    const aiClient = getGeminiClient(customApiKey);
    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-pro'];

    for (const modelName of modelsToTry) {
      try {
        const response = await aiClient.models.generateContent({
          model: modelName,
          contents: promptText,
          config: { systemInstruction, temperature: 0.7, maxOutputTokens: 450 },
        });
        if (response && response.text) {
          return res.json({ text: response.text, isAiGenerated: true, provider: 'gemini' });
        }
      } catch (err) {
        // Continue
      }
    }
  } catch (geminiErr: any) {
    console.log("Gemini API notice:", geminiErr?.message || geminiErr);
  }

  // 3. Fallback message if all APIs fail
  const fallbackMessage = isVi
    ? `⚠️ **Hệ thống AI đang bảo trì tạm thời.**\nVui lòng thử lại sau ít phút hoặc nhập API Key cá nhân trong phần Cài đặt ⚙️.`
    : `⚠️ **AI system is under temporary maintenance.**\nPlease try again shortly or configure your custom API key in Settings ⚙️.`;

  res.json({ text: fallbackMessage, isFallback: true, isQuotaExhausted: false });
});

// AI Journal Analysis Endpoint
app.post('/api/ai/journal-analyze', async (req, res) => {
  const { entries, language, customApiKey } = req.body;
  const isVi = language !== 'en';

  if (!entries || !Array.isArray(entries) || entries.length === 0) {
    return res.status(400).json({ error: "Không có nhật ký để phân tích." });
  }

  const entrySummary = entries.map((e: any, idx: number) => {
    const dateStr = e.createdAt ? new Date(e.createdAt).toLocaleDateString(isVi ? 'vi-VN' : 'en-US') : (isVi ? 'Gần đây' : 'Recently');
    if (isVi) {
      return `[Nhật ký #${idx + 1} - Ngày ${dateStr}]
Tiêu đề: ${e.title}
Mức độ tâm trạng (1-5): ${e.moodScore}/5
Triệu chứng ghi nhận: ${e.symptoms ? e.symptoms.join(', ') : 'Không'}
Nội dung: ${e.content}`;
    } else {
      return `[Journal Entry #${idx + 1} - Date ${dateStr}]
Title: ${e.title}
Mood Score (1-5): ${e.moodScore}/5
Symptoms Logged: ${e.symptoms ? e.symptoms.join(', ') : 'None'}
Content: ${e.content}`;
    }
  }).join('\n\n---\n\n');

  const systemInstruction = isVi
    ? `Bạn là chuyên gia phân tích tâm lý AI của Jabsychologist. 
Nhiệm vụ của bạn là phân tích chuỗi nhật ký cảm xúc và diễn biến triệu chứng tâm lý của người dùng theo thời gian.
QUY TẮC BẮT BUỘC: Bạn BẮT BUỘC phải viết toàn bộ giá trị văn bản trong đối tượng JSON bằng TIẾNG VIỆT.
Hãy đưa ra kết quả phân tích theo cấu trúc JSON chuẩn có dạng:
{
  "overallTrend": "Đánh giá tổng quan về diễn biến tâm trạng...",
  "symptomSummary": "Tóm tắt các triệu chứng tâm lý...",
  "encouragement": "Lời an ủi, động viên chân thành...",
  "recommendations": ["Khuyên 1", "Khuyên 2", "Khuyên 3", "Khuyên 4"]
}`
    : `You are an AI psychological analyst for Jabsychologist.
Analyze the user's emotion and symptom journal progression over time.
MANDATORY LANGUAGE REQUIREMENT: You MUST write ALL text string values inside the JSON object strictly in ENGLISH. Do NOT output Vietnamese.
Return JSON formatted as:
{
  "overallTrend": "Overview of mood trend...",
  "symptomSummary": "Summary of key symptoms...",
  "encouragement": "Warm words of encouragement...",
  "recommendations": ["Advice 1", "Advice 2", "Advice 3", "Advice 4"]
}`;

  const userPrompt = isVi
    ? `Dưới đây là các nhật ký của người dùng:\n\n${entrySummary}\n\nHãy phân tích diễn biến sức khỏe tinh thần và trả về định dạng JSON theo đúng cấu trúc. CHỈ THỊ HỆ THỐNG: Trả lời toàn bộ nội dung JSON bằng TIẾNG VIỆT.`
    : `Here are the user's journal entries:\n\n${entrySummary}\n\nPlease analyze the mental health progression and return JSON formatted as specified. MANDATORY SYSTEM DIRECTIVE: Output ALL JSON text values strictly in ENGLISH.`;

  // 1. Try Groq API (Primary)
  try {
    const isCustomGroqKey = customApiKey && customApiKey.trim().startsWith('gsk_');
    const groqKeyToUse = isCustomGroqKey ? customApiKey.trim() : GROQ_API_KEY;

    if (groqKeyToUse) {
      const groqText = await callGroqAi(systemInstruction, userPrompt, true, groqKeyToUse);
      if (groqText) {
        let cleanText = groqText.trim();
        if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```(json)?/, '').replace(/```$/, '').trim();
        }
        const parsed = JSON.parse(cleanText);
        return res.json({ analysis: parsed, provider: 'groq' });
      }
    }
  } catch (groqErr: any) {
    console.log("Groq Journal API Notice:", groqErr?.message || groqErr);
  }

  // 2. Try Gemini API (Secondary)
  try {
    const aiClient = getGeminiClient(customApiKey);
    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-pro'];

    for (const modelName of modelsToTry) {
      try {
        const response = await aiClient.models.generateContent({
          model: modelName,
          contents: userPrompt,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                overallTrend: { type: Type.STRING },
                symptomSummary: { type: Type.STRING },
                encouragement: { type: Type.STRING },
                recommendations: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ["overallTrend", "symptomSummary", "encouragement", "recommendations"],
            },
          },
        });

        if (response && response.text) {
          let rawText = response.text.trim();
          if (rawText.startsWith('```')) {
            rawText = rawText.replace(/^```(json)?/, '').replace(/```$/, '').trim();
          }
          const parsed = JSON.parse(rawText);
          return res.json({ analysis: parsed, provider: 'gemini' });
        }
      } catch (err) {
        // Try next
      }
    }
  } catch (geminiErr: any) {
    console.log("Gemini Journal API Notice:", geminiErr?.message || geminiErr);
  }

  // 3. Fallback local calculation
  const totalMood = entries.reduce((acc: number, e: any) => acc + (e.moodScore || 3), 0);
  const avgMood = (totalMood / entries.length).toFixed(1);

  const symptomCounts: Record<string, number> = {};
  entries.forEach((e: any) => {
    if (Array.isArray(e.symptoms)) {
      e.symptoms.forEach((s: string) => {
        symptomCounts[s] = (symptomCounts[s] || 0) + 1;
      });
    }
  });

  const topSymptoms = Object.entries(symptomCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([symptom, count]) => isVi ? `${symptom} (${count} lần)` : `${symptom} (${count} ${count > 1 ? 'times' : 'time'})`);

  const symptomText = topSymptoms.length > 0
    ? topSymptoms.join(', ')
    : (isVi ? 'Không ghi nhận triệu chứng bất thường nổi bật.' : 'No prominent recurring symptoms logged.');

  const moodStatus = Number(avgMood) >= 4.0
    ? (isVi ? 'Tâm trạng ổn định và tích cực.' : 'Stable and positive mood.')
    : Number(avgMood) >= 2.5
    ? (isVi ? 'Tâm trạng biến động ở mức trung bình, có dấu hiệu lo âu nhẹ.' : 'Moderate mood fluctuations with mild anxiety.')
    : (isVi ? 'Tâm trạng giảm sút, ghi nhận nhiều căng thẳng và mệt mỏi.' : 'Decreased mood with noticeable stress and fatigue.');

  const fallbackAnalysis = {
    overallTrend: isVi
      ? `Tổng kết chuỗi ${entries.length} nhật ký: Điểm tâm trạng trung bình đạt ${avgMood}/5.0. ${moodStatus}`
      : `Summary of ${entries.length} journal entries: Average mood score is ${avgMood}/5.0. ${moodStatus}`,
    symptomSummary: isVi
      ? `Các biểu hiện xuất hiện nhiều nhất: ${symptomText}.`
      : `Top recurring symptoms logged: ${symptomText}.`,
    encouragement: isVi
      ? 'Dù bất kỳ điều gì đang diễn ra, việc bạn kiên trì ghi chép cảm xúc mỗi ngày là một bước tiến vô cùng dũng cảm để lắng nghe bản thân. Hãy luôn dịu dàng với chính mình 💚'
      : 'Regardless of what is happening, tracking your feelings daily is a courageous step toward self-awareness. Be kind to yourself 💚',
    recommendations: isVi
      ? [
          'Dành 15-20 phút mỗi ngày đi dạo nhẹ nhàng ngoài trời để giải tỏa bớt căng thẳng.',
          'Áp dụng liệu pháp hít thở sâu 4-7-8 trước khi đi ngủ để cải thiện chất lượng giấc ngủ.',
          'Uống đủ nước, hạn chế sử dụng thiết bị điện tử 30 phút trước khi ngủ.',
          'Nếu cảm thấy mệt mỏi kéo dài, hãy chia sẻ cùng người thân hoặc tham vấn chuyên gia tâm lý.'
        ]
      : [
          'Take a 15-20 minute walk outdoors daily to release tension.',
          'Practice 4-7-8 deep breathing exercises before bedtime.',
          'Stay hydrated and avoid screens 30 minutes before sleep.',
          'Consider consulting a healthcare professional if fatigue persists.'
        ],
  };

  res.json({ analysis: fallbackAnalysis, isFallback: true });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
