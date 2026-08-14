import { Question } from '../types';

export const DSM5_QUESTIONS: Question[] = [
  // MOOD & DEPRESSION (Chương 4 - Rối loạn trầm cảm)
  {
    id: 'Q_0001',
    code: 'S001',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có cảm thấy khí sắc trầm, buồn bã, trống rỗng hoặc muốn khóc dai dẳng hầu như suốt cả ngày trong 2 tuần qua?',
    probabilities: {
      mdd: 0.95,
      adjustment_disorder: 0.70,
      normal_occupational_stress: 0.40,
      bipolar: 0.65,
      gad: 0.50,
      insomnia_disorder: 0.45
    }
  },
  {
    id: 'Q_0002',
    code: 'S002',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có bị giảm hoặc mất hẳn hứng thú / niềm vui trong hầu hết các hoạt động từng rất yêu thích (anhedonia)?',
    probabilities: {
      mdd: 0.90,
      adjustment_disorder: 0.55,
      normal_occupational_stress: 0.30,
      bipolar: 0.60,
      schizophrenia_spectrum: 0.65
    }
  },
  {
    id: 'Q_0003',
    code: 'S003',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có cảm giác vô dụng, tội lỗi quá mức hoặc tin rằng bản thân là gánh nặng cho người khác?',
    probabilities: {
      mdd: 0.85,
      adjustment_disorder: 0.50,
      bipolar: 0.60,
      normal_occupational_stress: 0.15
    }
  },
  {
    id: 'Q_0004',
    code: 'S004',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có cảm giác tuyệt vọng, bất lực hoặc vô vọng về tương lai kéo dài không tìm thấy lối thoát?',
    probabilities: {
      mdd: 0.88,
      adjustment_disorder: 0.60,
      gad: 0.55,
      ptsd: 0.65,
      normal_occupational_stress: 0.25
    }
  },
  {
    id: 'Q_0005',
    code: 'S005',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Triệu chứng trầm buồn của bạn có THUYÊN GIẢM rõ rệt vào những ngày nghỉ cuối tuần hoặc khi được rời khỏi công việc không?',
    probabilities: {
      normal_occupational_stress: 0.95,
      adjustment_disorder: 0.45,
      mdd: 0.10,
      bipolar: 0.10,
      gad: 0.20
    }
  },

  // BIPOLAR & MANIC TRAITS (Chương 3 - Rối loạn lưỡng cực)
  {
    id: 'Q_0006',
    code: 'S006',
    category: 'mood',
    chapterId: 3,
    chapterName: 'Rối loạn lưỡng cực và các rối loạn liên quan',
    text: 'Bạn từng có những giai đoạn kéo dài vài ngày mà khí sắc hưng phấn quá mức, tràn trề năng lượng và nói rất nhanh không?',
    probabilities: {
      bipolar: 0.95,
      adhd: 0.45,
      mdd: 0.05,
      normal_occupational_stress: 0.05
    }
  },
  {
    id: 'Q_0007',
    code: 'S007',
    category: 'mood',
    chapterId: 3,
    chapterName: 'Rối loạn lưỡng cực và các rối loạn liên quan',
    text: 'Trong những giai đoạn hưng phấn đó, bạn có cảm thấy mình chỉ cần ngủ 2-3 tiếng mỗi ngày mà không hề thấy mệt mỏi?',
    probabilities: {
      bipolar: 0.92,
      adhd: 0.35,
      insomnia_disorder: 0.15,
      normal_occupational_stress: 0.05
    }
  },
  {
    id: 'Q_0008',
    code: 'S008',
    category: 'mood',
    chapterId: 3,
    chapterName: 'Rối loạn lưỡng cực và các rối loạn liên quan',
    text: 'Bạn có xu hướng tham gia vào các hành vi liều lĩnh, tiêu xài hoang phí bốc đồng hoặc tự cao thái quá trong các giai đoạn này?',
    probabilities: {
      bipolar: 0.88,
      personality_disorder: 0.65,
      adhd: 0.50,
      normal_occupational_stress: 0.05
    }
  },

  // ANXIETY & PANIC (Chương 5 - Rối loạn lo âu)
  {
    id: 'Q_0009',
    code: 'S009',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có hay lo lắng quá mức, dai dẳng và khó kiểm soát về rất nhiều vấn đề trong cuộc sống (tài chính, gia đình, tương lai)?',
    probabilities: {
      gad: 0.95,
      social_anxiety: 0.60,
      adjustment_disorder: 0.65,
      normal_occupational_stress: 0.55
    }
  },
  {
    id: 'Q_0010',
    code: 'S010',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có thường xuyên cảm thấy căng thẳng thần kinh, bồn chồn, đứng ngồi không yên như "đang đứng trên đống lửa"?',
    probabilities: {
      gad: 0.88,
      panic_disorder: 0.70,
      normal_occupational_stress: 0.60,
      adhd: 0.50
    }
  },
  {
    id: 'Q_0011',
    code: 'S011',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn từng trải qua cơn hoảng sợ bùng phát đột ngột (tim đập dồn dập, vã mồ hôi, khó thở, sợ chết hoặc mất trí) trong vài phút?',
    probabilities: {
      panic_disorder: 0.95,
      ptsd: 0.65,
      gad: 0.50,
      normal_occupational_stress: 0.20
    }
  },
  {
    id: 'Q_0012',
    code: 'S012',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có liên tục lo sợ hoặc ám ảnh rằng một cơn hoảng sợ tương tự sẽ xuất hiện trở lại bất cứ lúc nào?',
    probabilities: {
      panic_disorder: 0.92,
      gad: 0.45,
      social_anxiety: 0.40
    }
  },
  {
    id: 'Q_0013',
    code: 'S013',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có sợ hãi tột độ việc bị người khác soi xét, đánh giá tiêu cực hoặc chê cười trong các tình huống xã hội / thuyết trình?',
    probabilities: {
      social_anxiety: 0.95,
      avoidant_personality: 0.80,
      gad: 0.45,
      normal_occupational_stress: 0.30
    }
  },
  {
    id: 'Q_0014',
    code: 'S014',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có cố tình né tránh các cuộc họp, sự kiện đông người hoặc tiệc tùng chỉ vì sợ bị mọi người chú ý hoặc phán xét?',
    probabilities: {
      social_anxiety: 0.92,
      personality_disorder: 0.70,
      gad: 0.40
    }
  },

  // OCD & COMPULSIONS (Chương 6 - Rối loạn ám ảnh cưỡng bức)
  {
    id: 'Q_0015',
    code: 'S015',
    category: 'cognition',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    text: 'Bạn có bị các suy nghĩ, hình ảnh hoặc sự thôi thúc ám ảnh xâm nhập lặp đi lặp lại ngoài ý muốn gây lo âu lớn?',
    probabilities: {
      ocd: 0.95,
      ptsd: 0.60,
      gad: 0.40
    }
  },
  {
    id: 'Q_0016',
    code: 'S016',
    category: 'behavior',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    text: 'Bạn có thôi thúc phải thực hiện các hành vi cưỡng bức lặp đi lặp lại (rửa tay nhiều lần, kiểm tra khóa cửa, đếm số, sắp xếp)?',
    probabilities: {
      ocd: 0.96,
      personality_disorder: 0.40
    }
  },
  {
    id: 'Q_0017',
    code: 'S017',
    category: 'behavior',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    text: 'Các hành vi kiểm tra, rửa tay hoặc nghi thức sắp xếp này có chiếm của bạn trên 1 giờ mỗi ngày khiến công việc bị chậm trễ?',
    probabilities: {
      ocd: 0.94,
      normal_occupational_stress: 0.05
    }
  },

  // TRAUMA & PTSD (Chương 7 - Rối loạn liên quan chấn thương và stress)
  {
    id: 'Q_0018',
    code: 'S018',
    category: 'trauma',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    text: 'Bạn có thường xuyên gặp ác mộng, hồi tưởng sống động (flashback) về một biến cố sang chấn tâm lý hoặc bạo lực trong quá khứ?',
    probabilities: {
      ptsd: 0.96,
      adjustment_disorder: 0.50,
      insomnia_disorder: 0.35
    }
  },
  {
    id: 'Q_0019',
    code: 'S019',
    category: 'trauma',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    text: 'Bạn có cố gắng né tránh mọi ký ức, suy nghĩ, con người hoặc địa điểm gợi nhớ lại sự kiện sang chấn đó?',
    probabilities: {
      ptsd: 0.93,
      adjustment_disorder: 0.55
    }
  },
  {
    id: 'Q_0020',
    code: 'S020',
    category: 'trauma',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    text: 'Bạn có trong trạng thái cảnh giác cao độ (hypervigilance), dễ bị giật mình hoặc căng thẳng thần kinh dai dẳng từ sau sự kiện đó?',
    probabilities: {
      ptsd: 0.90,
      gad: 0.60,
      panic_disorder: 0.55
    }
  },

  // NEURODEVELOPMENTAL & ADHD (Chương 1 - Rối loạn phát triển thần kinh)
  {
    id: 'Q_0021',
    code: 'S021',
    category: 'cognition',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Bạn có cực kỳ khó khăn trong việc duy trì sự tập trung chú ý khi làm công việc cần sự tỉ mỉ hoặc đọc tài liệu dài?',
    probabilities: {
      adhd: 0.92,
      mdd: 0.70,
      normal_occupational_stress: 0.65,
      gad: 0.60
    }
  },
  {
    id: 'Q_0022',
    code: 'S022',
    category: 'cognition',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Bạn có hay xao nhãng, thất lạc đồ đạc, quên cuộc hẹn hoặc khó sắp xếp, lập kế hoạch công việc đúng hạn?',
    probabilities: {
      adhd: 0.90,
      normal_occupational_stress: 0.50,
      mdd: 0.55
    }
  },
  {
    id: 'Q_0023',
    code: 'S023',
    category: 'behavior',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Các triệu chứng khó tập trung, hay quên hoặc bồn chồn của bạn ĐÃ XUẤT HIỆN TỪ THỜI THƠ ẤU (trước 12 tuổi) phải không?',
    probabilities: {
      adhd: 0.95,
      normal_occupational_stress: 0.05,
      mdd: 0.10,
      gad: 0.15
    }
  },
  {
    id: 'Q_0024',
    code: 'S024',
    category: 'behavior',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Bạn có thường nói xen vào lời người khác, ngắt lời hoặc ra quyết định bốc đồng không suy nghĩ kỹ hậu quả?',
    probabilities: {
      adhd: 0.88,
      bipolar: 0.65,
      personality_disorder: 0.55
    }
  },

  // SLEEP & INSOMNIA (Chương 12 - Rối loạn thức - ngủ)
  {
    id: 'Q_0025',
    code: 'S025',
    category: 'sleep',
    chapterId: 12,
    chapterName: 'Rối loạn thức - ngủ (Sleep-Wake)',
    text: 'Bạn có trằn trọc trên giường hơn 30 phút mới có thể đi vào giấc ngủ, xảy ra ít nhất 3 đêm mỗi tuần?',
    probabilities: {
      insomnia_disorder: 0.94,
      gad: 0.80,
      mdd: 0.75,
      normal_occupational_stress: 0.65
    }
  },
  {
    id: 'Q_0026',
    code: 'S026',
    category: 'sleep',
    chapterId: 12,
    chapterName: 'Rối loạn thức - ngủ (Sleep-Wake)',
    text: 'Bạn có hay thức giấc nhiều lần giữa đêm hoặc thức giấc quá sớm (lúc 3-4h sáng) và không thể ngủ lại được?',
    probabilities: {
      insomnia_disorder: 0.92,
      mdd: 0.85,
      ptsd: 0.60
    }
  },
  {
    id: 'Q_0027',
    code: 'S027',
    category: 'sleep',
    chapterId: 12,
    chapterName: 'Rối loạn thức - ngủ (Sleep-Wake)',
    text: 'Tình trạng mất ngủ hoặc ngủ không sâu giấc này đã kéo dài LIÊN TỤC TRÊN 3 THÁNG dù bạn có đủ thời gian và không gian ngủ?',
    probabilities: {
      insomnia_disorder: 0.96,
      normal_occupational_stress: 0.20,
      mdd: 0.65
    }
  },

  // PSYCHOTIC SPECTRUM (Chương 2 - Rối loạn phổ tâm thần phân liệt)
  {
    id: 'Q_0028',
    code: 'S028',
    category: 'perception',
    chapterId: 2,
    chapterName: 'Rối loạn phổ tâm thần phân liệt và loạn thần khác',
    text: 'Bạn có từng nghe thấy âm thanh, tiếng nói trò chuyện, bàn tán hoặc ra lệnh bên tai mà người xung quanh hoàn toàn không nghe thấy?',
    probabilities: {
      schizophrenia_spectrum: 0.95,
      bipolar: 0.35,
      mdd: 0.15,
      normal_occupational_stress: 0.01
    }
  },
  {
    id: 'Q_0029',
    code: 'S029',
    category: 'perception',
    chapterId: 2,
    chapterName: 'Rối loạn phổ tâm thần phân liệt và loạn thần khác',
    text: 'Bạn có tin chắc chắn rằng mình đang bị một thế lực, tổ chức hoặc người nào đó theo dõi, đầu độc hoặc giám sát tâm trí?',
    probabilities: {
      schizophrenia_spectrum: 0.94,
      bipolar: 0.30,
      personality_disorder: 0.30,
      normal_occupational_stress: 0.01
    }
  },
  {
    id: 'Q_0030',
    code: 'S030',
    category: 'cognition',
    chapterId: 2,
    chapterName: 'Rối loạn phổ tâm thần phân liệt và loạn thần khác',
    text: 'Bạn có cảm thấy luồng suy nghĩ của mình bị đứt đoạn đột ngột, hỗn loạn hoặc cảm giác có người "cấy" suy nghĩ lạ vào đầu bạn?',
    probabilities: {
      schizophrenia_spectrum: 0.93,
      bipolar: 0.25,
      normal_occupational_stress: 0.01
    }
  },

  // PERSONALITY & INTERPERSONAL TRAITS (Chương 17 - Rối loạn nhân cách)
  {
    id: 'Q_0031',
    code: 'S031',
    category: 'behavior',
    chapterId: 17,
    chapterName: 'Rối loạn nhân cách (Personality)',
    text: 'Bạn có vô cùng sợ bị bỏ rơi và thường có phản ứng cảm xúc dữ dội, thất thường trong các mối quan hệ thân thiết?',
    probabilities: {
      personality_disorder: 0.94,
      bipolar: 0.50,
      ptsd: 0.40,
      normal_occupational_stress: 0.10
    }
  },
  {
    id: 'Q_0032',
    code: 'S032',
    category: 'cognition',
    chapterId: 17,
    chapterName: 'Rối loạn nhân cách (Personality)',
    text: 'Bạn có nhận thấy hình ảnh bản thân (self-image) luôn bất định, cảm giác trống rỗng trong lòng kéo dài từ tuổi vị thành niên?',
    probabilities: {
      personality_disorder: 0.92,
      mdd: 0.55,
      adjustment_disorder: 0.30
    }
  },

  // WORKPLACE BURNOUT vs CLINICAL DIFFERENTIATION
  {
    id: 'Q_0033',
    code: 'S033',
    category: 'body',
    chapterId: 0,
    chapterName: 'Thang đo Stress Lâm sàng đối chứng',
    text: 'Bạn có cảm thấy kiệt sức tinh thần (emotional exhaustion) sau một ngày dài đối mặt với áp lực công việc hoặc kỳ vọng nghề nghiệp?',
    probabilities: {
      normal_occupational_stress: 0.95,
      mdd: 0.80,
      gad: 0.85,
      adjustment_disorder: 0.80
    }
  },
  {
    id: 'Q_0034',
    code: 'S034',
    category: 'cognition',
    chapterId: 0,
    chapterName: 'Thang đo Stress Lâm sàng đối chứng',
    text: 'Bạn có trở nên xa lánh, hoài nghi hoặc cáu gắt với khách hàng, đồng nghiệp hay cấp trên do áp lực quá tải không?',
    probabilities: {
      normal_occupational_stress: 0.90,
      adjustment_disorder: 0.70,
      mdd: 0.60
    }
  },
  {
    id: 'Q_0035',
    code: 'S035',
    category: 'cognition',
    chapterId: 0,
    chapterName: 'Thang đo Stress Lâm sàng đối chứng',
    text: 'Bạn có vẫn cảm thấy hứng thú và vui vẻ khi tham gia các sở thích cá nhân, chơi thể thao hoặc đi du lịch cùng bạn bè?',
    probabilities: {
      normal_occupational_stress: 0.92,
      adjustment_disorder: 0.50,
      mdd: 0.08,
      gad: 0.45
    }
  },
  {
    id: 'Q_0036',
    code: 'S036',
    category: 'body',
    chapterId: 0,
    chapterName: 'Thang đo Stress Lâm sàng đối chứng',
    text: 'Cơ thể bạn có thường xuyên xuất hiện các triệu chứng đau vai gáy, đau đầu căng cơ hoặc mỏi mắt liên quan đến ngồi làm việc lâu?',
    probabilities: {
      normal_occupational_stress: 0.88,
      gad: 0.75,
      insomnia_disorder: 0.60
    }
  },
  {
    id: 'Q_0037',
    code: 'S037',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có cảm giác buồn bã, khóc lóc quá mức sau một sự kiện đổi việc, thất nghiệp hoặc mâu thuẫn đồng nghiệp trong 3 tháng gần đây?',
    probabilities: {
      adjustment_disorder: 0.95,
      normal_occupational_stress: 0.60,
      mdd: 0.65
    }
  },
  {
    id: 'Q_0038',
    code: 'S038',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có hay thức giấc giữa đêm với nhịp tim dồn dập vì nằm mơ hoặc lo lắng về các công việc chưa hoàn thành ở cơ quan?',
    probabilities: {
      normal_occupational_stress: 0.80,
      gad: 0.85,
      insomnia_disorder: 0.80,
      panic_disorder: 0.50
    }
  },
  {
    id: 'Q_0039',
    code: 'S039',
    category: 'cognition',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Bạn có thường xuyên trì hoãn (procrastination) các công việc nhàm chán đến sát deadline mới có thể tập trung hoàn thành?',
    probabilities: {
      adhd: 0.88,
      normal_occupational_stress: 0.75,
      mdd: 0.60
    }
  },
  {
    id: 'Q_0040',
    code: 'S040',
    category: 'behavior',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    text: 'Bạn có phải kiểm tra đi kiểm tra lại email, số liệu văn bản nhiều lần vì ám ảnh sợ phạm phải lỗi sai dù đã kiểm tra kỹ?',
    probabilities: {
      ocd: 0.85,
      gad: 0.70,
      normal_occupational_stress: 0.60
    }
  },
  {
    id: 'Q_0041',
    code: 'S041',
    category: 'trauma',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    text: 'Bạn có liên tục cảm thấy căng thẳng bùng nổ, rùng mình hoặc đổ mồ hôi khi bước vào không gian văn phòng hoặc gặp mặt cấp trên khó tính?',
    probabilities: {
      adjustment_disorder: 0.88,
      normal_occupational_stress: 0.75,
      ptsd: 0.50,
      social_anxiety: 0.60
    }
  },
  {
    id: 'Q_0042',
    code: 'S042',
    category: 'behavior',
    chapterId: 17,
    chapterName: 'Rối loạn nhân cách (Personality)',
    text: 'Bạn có xu hướng cầu toàn hoàn hảo (perfectionism) cực đoan đến mức không dám giao việc cho ai và thường xuyên tự làm thêm giờ?',
    probabilities: {
      personality_disorder: 0.90,
      ocd: 0.75,
      normal_occupational_stress: 0.65
    }
  },
  {
    id: 'Q_0043',
    code: 'S043',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có bị giảm cảm giác thèm ăn hoặc ăn vô độ do căng thẳng thần kinh trong 2 tuần qua?',
    probabilities: {
      mdd: 0.82,
      gad: 0.70,
      normal_occupational_stress: 0.60
    }
  },
  {
    id: 'Q_0044',
    code: 'S044',
    category: 'body',
    chapterId: 12,
    chapterName: 'Rối loạn thức - ngủ (Sleep-Wake)',
    text: 'Bạn có cảm giác buồn ngủ rũ rượi vào ban ngày dù tối hôm trước đã nằm trên giường hơn 8 tiếng?',
    probabilities: {
      insomnia_disorder: 0.88,
      mdd: 0.75,
      normal_occupational_stress: 0.70
    }
  },
  {
    id: 'Q_0045',
    code: 'S045',
    category: 'anxiety',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có hay có cảm giác bồn chồn, tim đập nhanh hoặc vã mồ hôi tay khi chuẩn bị phải gọi điện thoại hoặc gửi email công việc?',
    probabilities: {
      social_anxiety: 0.88,
      gad: 0.70,
      normal_occupational_stress: 0.55
    }
  },
  {
    id: 'Q_0046',
    code: 'S046',
    category: 'mood',
    chapterId: 3,
    chapterName: 'Rối loạn lưỡng cực và các rối loạn liên quan',
    text: 'Tâm trạng của bạn có từng thay đổi như "tàu lượn siêu tốc" trong cùng một ngày mà không hiểu rõ lý do vì sao?',
    probabilities: {
      bipolar: 0.88,
      personality_disorder: 0.85,
      adhd: 0.60
    }
  },
  {
    id: 'Q_0047',
    code: 'S047',
    category: 'cognition',
    chapterId: 2,
    chapterName: 'Rối loạn phổ tâm thần phân liệt và loạn thần khác',
    text: 'Bạn có cảm thấy không gian xung quanh hoặc chính bản thân mình trở nên xa lạ, tách rời, như đang diễn ra trong một bộ phim (derealization/depersonalization)?',
    probabilities: {
      panic_disorder: 0.75,
      ptsd: 0.78,
      schizophrenia_spectrum: 0.80,
      gad: 0.50
    }
  },
  {
    id: 'Q_0048',
    code: 'S048',
    category: 'behavior',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    text: 'Bạn có hay nhịp chân, gõ bút, xoay khớp hoặc liên tục di chuyển vị trí khi phải ngồi yên trong các buổi họp hoặc giờ làm việc?',
    probabilities: {
      adhd: 0.92,
      gad: 0.65,
      normal_occupational_stress: 0.45
    }
  },
  {
    id: 'Q_0049',
    code: 'S049',
    category: 'behavior',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    text: 'Bạn có bứt rứt không yên nếu đồ đạc trên bàn làm việc không được sắp xếp thẳng hàng hoặc cân đối chính xác?',
    probabilities: {
      ocd: 0.88,
      personality_disorder: 0.60,
      normal_occupational_stress: 0.30
    }
  },
  {
    id: 'Q_0050',
    code: 'S050',
    category: 'trauma',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    text: 'Bạn có hay gặp ác mộng hoặc mất ngủ tái diễn sau khi nghe những lời chỉ trích nặng nề từ người giám sát / cấp trên?',
    probabilities: {
      adjustment_disorder: 0.88,
      normal_occupational_stress: 0.75,
      ptsd: 0.50
    }
  },
  {
    id: 'Q_0051',
    code: 'S051',
    category: 'mood',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    text: 'Bạn có hay thức dậy với cảm giác uể oải, nặng trĩu trong lồng ngực vào mỗi sáng sớm và không muốn đối mặt với ngày mới?',
    probabilities: {
      mdd: 0.90,
      normal_occupational_stress: 0.75,
      adjustment_disorder: 0.75,
      gad: 0.65
    }
  },
  {
    id: 'Q_0052',
    code: 'S052',
    category: 'cognition',
    chapterId: 17,
    chapterName: 'Rối loạn nhân cách (Personality)',
    text: 'Bạn có cảm giác cô đơn sâu sắc hoặc khó tin tưởng bất kỳ ai ngay cả khi ở giữa bạn bè thân thiết hoặc gia đình?',
    probabilities: {
      personality_disorder: 0.88,
      mdd: 0.70,
      social_anxiety: 0.65
    }
  },
  {
    id: 'Q_0053',
    code: 'S053',
    category: 'body',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    text: 'Bạn có từng đi khám tim mạch, tiêu hóa hoặc thần kinh vì đau ngực, khó thở, tức bụng nhưng bác sĩ không tìm ra tổn thương thực thể?',
    probabilities: {
      panic_disorder: 0.90,
      gad: 0.82,
      normal_occupational_stress: 0.60
    }
  }
];
