import { ClinicalScale } from '../types';

export const CLINICAL_SCALES: ClinicalScale[] = [
  {
    id: 'PHQ-9',
    name: 'Bảng câu hỏi Sức khỏe Bệnh nhân PHQ-9 (Trầm cảm)',
    shortName: 'PHQ-9',
    tag: 'Trầm cảm',
    description: 'Thang đo chuẩn hóa quốc tế 9 câu hỏi giúp sàng lọc và đánh giá mức độ nghiêm trọng của các triệu chứng trầm cảm trong 2 tuần qua.',
    questionCount: 9,
    estMinutes: 3,
    thresholdScore: 10,
    maxScore: 27,
    getSeverityLabel: (score: number) => {
      if (score <= 4) return {
        level: 'Mức độ Tối thiểu / Bình thường (0-4 điểm)',
        color: '#2E7D32',
        badgeClass: 'match-high',
        advice: 'Khí sắc của bạn hiện tại ổn định. Hãy tiếp tục duy trì chế độ sinh hoạt, nghỉ ngơi và tập luyện khoa học.'
      };
      if (score <= 9) return {
        level: 'Trầm cảm Nhẹ (5-9 điểm)',
        color: '#2E7D32',
        badgeClass: 'match-high',
        advice: 'Có thể bạn đang trải qua mệt mỏi hoặc stress tạm thời do công việc/cuộc sống. Hãy nghỉ ngơi, ngủ đủ giấc và trò chuyện với người thân.'
      };
      if (score <= 14) return {
        level: 'Trầm cảm Trung bình (10-14 điểm) — Ngưỡng cần quan tâm',
        color: '#F0902E',
        badgeClass: 'match-med',
        advice: 'Triệu chứng đã bắt đầu ảnh hưởng đến năng lượng và công việc. Bạn nên tìm kiếm ý kiến tư vấn từ chuyên gia tâm lý học lâm sàng.'
      };
      if (score <= 19) return {
        level: 'Trầm cảm Trung bình nặng (15-19 điểm)',
        color: '#E65100',
        badgeClass: 'match-med',
        advice: 'Nguy cơ cao suy giảm chức năng lâm sàng. Đề nghị bạn đặt lịch hẹn sớm với nhà tâm lý học hoặc bác sĩ tâm thần.'
      };
      return {
        level: 'Trầm cảm Nặng (20-27 điểm)',
        color: '#B94436',
        badgeClass: 'match-low',
        advice: 'Mức độ triệu chứng tự báo cáo rất cao. Bạn nên đến cơ sở y tế chuyên khoa tâm thần hoặc liên hệ đường dây nóng hỗ trợ tâm lý ngay.'
      };
    },
    questions: [
      {
        id: 'phq9_1',
        text: '1. Ít hứng thú hoặc không có niềm vui khi làm việc gì đó?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_2',
        text: '2. Cảm thấy buồn bã, chán nản, hoặc tuyệt vọng?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_3',
        text: '3. Khó đi vào giấc ngủ, ngủ không sâu giấc, hoặc ngủ quá nhiều?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_4',
        text: '4. Cảm thấy mệt mỏi hoặc thiếu năng lượng nghiêm trọng?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_5',
        text: '5. Chán ăn hoặc ăn quá nhiều bất thường?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_6',
        text: '6. Cảm thấy tồi tệ về bản thân — hoặc cảm thấy mình là người thất bại, làm gia đình thất vọng?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_7',
        text: '7. Khó tập trung vào những việc như đọc báo hoặc làm việc trên máy tính?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_8',
        text: '8. Di chuyển hoặc nói năng chậm chạp đến mức người khác chú ý? Hoặc bồn chồn, đứng ngồi không yên nhiều hơn bình thường?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'phq9_9',
        text: '9. Có suy nghĩ rằng thà mình chết đi cho xong, hoặc muốn làm tổn thương bản thân bằng cách nào đó?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      }
    ]
  },
  {
    id: 'GAD-7',
    name: 'Thang đo Rối loạn Lo âu Lan tỏa GAD-7',
    shortName: 'GAD-7',
    tag: 'Lo âu',
    description: 'Thang đo 7 câu hỏi tiêu chuẩn giúp sàng lọc, nhận diện và định lượng mức độ lo âu lan tỏa trong 2 tuần gần đây.',
    questionCount: 7,
    estMinutes: 2,
    thresholdScore: 10,
    maxScore: 21,
    getSeverityLabel: (score: number) => {
      if (score <= 4) return {
        level: 'Lo âu Tối thiểu / Bình thường (0-4 điểm)',
        color: '#2E7D32',
        badgeClass: 'match-high',
        advice: 'Mức độ lo âu của bạn trong ngưỡng bình thường của đời sống hàng ngày.'
      };
      if (score <= 9) return {
        level: 'Lo âu Nhẹ (5-9 điểm)',
        color: '#2E7D32',
        badgeClass: 'match-high',
        advice: 'Bạn có những lo lắng nhẹ, có thể liên quan đến deadline hoặc biến cố nhỏ. Hãy thực hành hít thở sâu và thư giãn.'
      };
      if (score <= 14) return {
        level: 'Lo âu Trung bình (10-14 điểm) — Ngưỡng lâm sàng',
        color: '#F0902E',
        badgeClass: 'match-med',
        advice: 'Mức độ lo âu đã đáng kể. Bạn nên cân nhắc trò chuyện với nhà tư vấn tâm lý để học kỹ năng quản lý lo âu.'
      };
      return {
        level: 'Lo âu Nặng (15-21 điểm)',
        color: '#B94436',
        badgeClass: 'match-low',
        advice: 'Sự lo âu đang gây ảnh hưởng lớn đến sức khỏe thể chất và tinh thần. Khuyến nghị thăm khám bác sĩ chuyên khoa sớm.'
      };
    },
    questions: [
      {
        id: 'gad7_1',
        text: '1. Cảm thấy bồn chồn, lo lắng, hoặc căng thẳng thần kinh?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_2',
        text: '2. Không thể ngừng hoặc không thể kiểm soát được sự lo lắng?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_3',
        text: '3. Lo lắng quá mức về nhiều thứ khác nhau trong cuộc sống?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_4',
        text: '4. Khó có thể thư giãn hoặc thả lỏng cơ thể?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_5',
        text: '5. Bồn chồn đến mức khó có thể ngồi yên một chỗ?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_6',
        text: '6. Dễ bị bực bội, cáu gắt hoặc khó chịu?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      },
      {
        id: 'gad7_7',
        text: '7. Cảm thấy sợ hãi như thể có điều gì đó tồi tệ sắp xảy ra?',
        options: [
          { label: 'Hoàn toàn không', score: 0 },
          { label: 'Vài ngày', score: 1 },
          { label: 'Hơn nửa số ngày', score: 2 },
          { label: 'Hầu như mỗi ngày', score: 3 }
        ]
      }
    ]
  },
  {
    id: 'PSS-10',
    name: 'Thang đo Nhận thức Stress PSS-10 (Burnout vs Bệnh lý)',
    shortName: 'PSS-10',
    tag: 'Stress & Burnout',
    description: 'Thang đo 10 câu hỏi chuẩn lâm sàng giúp phân biệt rõ ràng giữa áp lực, kiệt sức công việc (Burnout) với bệnh lý tâm thần mạn tính.',
    questionCount: 10,
    estMinutes: 3,
    thresholdScore: 14,
    maxScore: 40,
    getSeverityLabel: (score: number) => {
      if (score <= 13) return {
        level: 'Stress Thấp / Kiểm soát Tốt (0-13 điểm)',
        color: '#2E7D32',
        badgeClass: 'match-high',
        advice: 'Bạn đang quản lý áp lực cuộc sống và công việc tốt. Không có dấu hiệu kiệt sức nguy hiểm.'
      };
      if (score <= 26) return {
        level: 'Stress Trung bình — Nguy cơ Kiệt sức (14-26 điểm)',
        color: '#F0902E',
        badgeClass: 'match-med',
        advice: 'Đây là tình trạng Burnout (kiệt sức nghề nghiệp) phổ biến. Cần giảm tải giờ làm, nghỉ ngơi cuối tuần.'
      };
      return {
        level: 'Stress Cực kỳ Cao / Quá tải Nặng (27-40 điểm)',
        color: '#B94436',
        badgeClass: 'match-low',
        advice: 'Mức độ áp lực vượt quá ngưỡng chịu đựng. Cần nghỉ ngơi khẩn cấp và tìm kiếm hỗ trợ chuyên môn.'
      };
    },
    questions: [
      {
        id: 'pss10_1',
        text: '1. Bạn có thường bị bực bội vì một điều gì đó xảy ra bất ngờ ngoài dự kiến?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      },
      {
        id: 'pss10_2',
        text: '2. Bạn có cảm thấy mình không thể kiểm soát được những việc quan trọng trong cuộc sống?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      },
      {
        id: 'pss10_3',
        text: '3. Bạn có thường cảm thấy lo lắng, bồn chồn và căng thẳng thần kinh do công việc?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      },
      {
        id: 'pss10_4',
        text: '4. Bạn có tin tưởng vào khả năng giải quyết các rắc rối cá nhân của mình không? (Câu hỏi đảo điểm)',
        options: [
          { label: 'Rất thường xuyên', score: 0 },
          { label: 'Thường xuyên', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Hiếm khi', score: 3 },
          { label: 'Không bao giờ', score: 4 }
        ]
      },
      {
        id: 'pss10_5',
        text: '5. Bạn có cảm thấy mọi việc đang diễn ra đúng theo ý muốn của mình không? (Câu hỏi đảo điểm)',
        options: [
          { label: 'Rất thường xuyên', score: 0 },
          { label: 'Thường xuyên', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Hiếm khi', score: 3 },
          { label: 'Không bao giờ', score: 4 }
        ]
      },
      {
        id: 'pss10_6',
        text: '6. Bạn có thấy mình không thể ứng phó nổi với tất cả những việc cần làm?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      },
      {
        id: 'pss10_7',
        text: '7. Bạn có làm chủ được những gián đoạn hay khó khăn trong công việc không? (Câu hỏi đảo điểm)',
        options: [
          { label: 'Rất thường xuyên', score: 0 },
          { label: 'Thường xuyên', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Hiếm khi', score: 3 },
          { label: 'Không bao giờ', score: 4 }
        ]
      },
      {
        id: 'pss10_8',
        text: '8. Bạn có cảm thấy mình kiểm soát tốt mọi áp lực và thử thách không? (Câu hỏi đảo điểm)',
        options: [
          { label: 'Rất thường xuyên', score: 0 },
          { label: 'Thường xuyên', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Hiếm khi', score: 3 },
          { label: 'Không bao giờ', score: 4 }
        ]
      },
      {
        id: 'pss10_9',
        text: '9. Bạn có bực bội vì những chuyện nằm ngoài tầm kiểm soát của bạn?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      },
      {
        id: 'pss10_10',
        text: '10. Bạn có cảm thấy khó khăn dồn dập đến mức không thể nào vượt qua nổi?',
        options: [
          { label: 'Không bao giờ', score: 0 },
          { label: 'Hiếm khi', score: 1 },
          { label: 'Thỉnh thoảng', score: 2 },
          { label: 'Thường xuyên', score: 3 },
          { label: 'Rất thường xuyên', score: 4 }
        ]
      }
    ]
  }
];
