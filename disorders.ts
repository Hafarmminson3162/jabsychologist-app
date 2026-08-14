import { Disorder } from '../types';

export const DSM5_DISORDERS: Disorder[] = [
  {
    id: 'healthy_normal',
    name: 'Sức Khỏe Tinh Thần Bình Thường & Ổn Định',
    code: 'DSM-5 V71.09 (ICD-10 Z03.89)',
    category: 'Trạng thái Sức khỏe Bình thường',
    chapterId: 0,
    chapterName: 'Đánh giá Sức khỏe Tinh thần Khỏe mạnh',
    prior: 0.25,
    originType: 'normal_stress',
    clinicalDescription: 'Trạng thái sức khỏe tinh thần bình thường, cân bằng và ổn định. Không đáp ứng tiêu chuẩn chẩn đoán của bất kỳ rối loạn tâm thần nào theo cẩm nang DSM-5.',
    differentiationFromNormalStress: 'Sức khỏe tinh thần hoàn toàn khỏe mạnh, tâm trạng thoải mái, không có dấu hiệu suy giảm chức năng, kiệt sức hay lo âu dai dẳng.',
    dsm5CriteriaSummary: [
      'Không đáp ứng bất kỳ tiêu chuẩn chẩn đoán nào của các rối loạn tâm thần theo DSM-5.',
      'Khả năng kiểm soát cảm xúc, nhận thức và hành vi hoàn toàn bình thường.',
      'Duy trì mối quan hệ xã hội, công việc và học tập cân bằng, tích cực.'
    ]
  },
  {
    id: 'normal_occupational_stress',
    name: 'Stress Công Việc & Kiệt Sức Thông Thường (Burnout)',
    code: 'DSM-5 Z73.0 (ICD-10 Z73.0)',
    category: 'Phản ứng stress thông thường',
    chapterId: 0,
    chapterName: 'Thang đo Stress Lâm sàng đối chứng',
    prior: 0.16,
    originType: 'normal_stress',
    clinicalDescription: 'Tình trạng mệt mỏi, căng thẳng và quá tải tạm thời liên quan trực tiếp đến khối lượng công việc cường độ cao. Không đáp ứng đủ tiêu chuẩn rối loạn tâm thần lâm sàng theo DSM-5.',
    differentiationFromNormalStress: 'Đây chính là stress thông thường do áp lực công việc. Khác với bệnh tâm thần lâm sàng: triệu chứng thuyên giảm rõ rệt vào ngày nghỉ; lòng tự trọng không bị tổn hại sâu sắc; khả năng kiểm định thực tại hoàn toàn nguyên vẹn.',
    dsm5CriteriaSummary: [
      'Căng thẳng, mệt mỏi liên quan trực tiếp đến cường độ công việc cao hoặc môi trường học tập.',
      'Triệu chứng giảm rõ rệt khi được nghỉ ngơi hoặc giảm tải công việc.',
      'Không có hoang tưởng, ảo giác, ý tưởng tự sát hay hành vi cưỡng bức lâm sàng.'
    ]
  },
  {
    id: 'adjustment_disorder',
    name: 'Rối Loạn Thích Ứng (Adjustment Disorder)',
    code: 'DSM-5 309.28 (ICD-10 F43.23)',
    category: 'Rối loạn liên quan đến stress & sang chấn',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    prior: 0.10,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Triệu chứng lo âu, trầm cảm xuất hiện trong vòng 3 tháng sau biến cố hoặc sang chấn tâm lý - xã hội (chia tay, đổi việc, mất mát). Mức độ đau khổ vượt quá phản ứng bình thường.',
    differentiationFromNormalStress: 'Mức độ suy giảm chức năng nghề nghiệp và xã hội rõ rệt hơn, cảm giác bất lực dai dẳng và không tự phục hồi ngay khi kết thúc giờ làm việc.',
    dsm5CriteriaSummary: [
      'Triệu chứng cảm xúc/hành vi xuất hiện trong vòng 3 tháng sau biến cố.',
      'Đau khổ vượt quá phản ứng thông thường trước tác nhân gây stress.',
      'Không kéo dài quá 6 tháng sau khi tác nhân stress chấm dứt.'
    ]
  },
  {
    id: 'gad',
    name: 'Rối Loạn Lo Âu Lan Tỏa (GAD)',
    code: 'DSM-5 300.02 (ICD-10 F41.1)',
    category: 'Rối loạn lo âu',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    prior: 0.10,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Sự lo âu và lo lắng quá mức, dai dẳng về nhiều vấn đề cuộc sống kéo dài ít nhất 6 tháng mà người bệnh khó có thể tự kiểm soát.',
    differentiationFromNormalStress: 'Sự lo lắng lan tỏa sang mọi khía cạnh cuộc sống chứ không chỉ riêng công việc, kèm theo căng cơ, khó ngủ, bồn chồn và đứng ngồi không yên dai dẳng.',
    dsm5CriteriaSummary: [
      'Lo âu quá mức hầu hết các ngày trong ít nhất 6 tháng về nhiều sự kiện.',
      'Khó kiểm soát được sự lo lắng.',
      'Có ít nhất 3 triệu chứng: bồn chồn, mệt mỏi, khó tập trung, căng cơ, rối loạn giấc ngủ.'
    ]
  },
  {
    id: 'mdd',
    name: 'Rối Loạn Trầm Cảm Chủ Yếu (Major Depressive Disorder)',
    code: 'DSM-5 296.99 (ICD-10 F32.9)',
    category: 'Rối loạn trầm cảm',
    chapterId: 4,
    chapterName: 'Rối loạn trầm cảm (Depressive)',
    prior: 0.09,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Giảm khí sắc nặng nề hoặc mất hoàn toàn hứng thú/sở thích (Anhedonia) trong hầu hết các hoạt động kéo dài liên tục ít nhất 2 tuần.',
    differentiationFromNormalStress: 'Gây mất khả năng cảm nhận niềm vui ngay cả trong sở thích cá nhân, kèm cảm giác vô dụng, tội lỗi sâu sắc, suy nghĩ tiêu cực kéo dài không tự khỏi khi nghỉ ngơi.',
    dsm5CriteriaSummary: [
      'Có ít nhất 5 triệu chứng kéo dài ít nhất 2 tuần (bắt buộc có khí sắc trầm hoặc mất thích thú).',
      'Thay đổi cân nặng/khẩu vị, mất ngủ hoặc ngủ quá nhiều.',
      'Cảm giác vô dụng hoặc ý nghĩ về cái chết / tự sát.'
    ]
  },
  {
    id: 'adhd',
    name: 'Rối Loạn Tăng Động / Giảm Chú Ý (ADHD)',
    code: 'DSM-5 314.01 (ICD-10 F90.2)',
    category: 'Rối loạn phát triển thần kinh',
    chapterId: 1,
    chapterName: 'Rối loạn phát triển thần kinh (Neurodevelopmental)',
    prior: 0.08,
    originType: 'congenital_neurodevelopmental',
    clinicalDescription: 'Mẫu hình mất chú ý và/hoặc tăng động - bốc đồng dai dẳng gây cản trở chức năng hoặc sự phát triển, khởi phát từ thời thơ ấu.',
    differentiationFromNormalStress: 'Biểu hiện từ thời thơ ấu (trước 12 tuổi), mang tính chất phát triển thần kinh bẩm sinh, không phải chỉ xuất hiện tạm thời khi công việc áp lực.',
    dsm5CriteriaSummary: [
      'Khó duy trì chú ý trong công việc hoặc hoạt động sinh hoạt hàng ngày.',
      'Dễ bị xao nhãng bởi các tác nhân bên ngoài, hay quên, tính tổ chức kém.',
      'Bồn chồn, hay cựa quậy, nói quá nhiều hoặc hành động bốc đồng.'
    ]
  },
  {
    id: 'social_anxiety',
    name: 'Rối Loạn Lo Âu Xã Hội (Social Anxiety Disorder)',
    code: 'DSM-5 300.23 (ICD-10 F40.10)',
    category: 'Rối loạn lo âu',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    prior: 0.07,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Sợ hãi hoặc lo âu mãnh liệt về một hoặc nhiều tình huống xã hội mà bản thân có thể bị soi xét, phán xét tiêu cực.',
    differentiationFromNormalStress: 'Sợ hãi tột độ bị đánh giá tiêu cực hoặc làm nhục nơi công cộng, né tránh giao tiếp xã hội kéo dài liên tục trên 6 tháng.',
    dsm5CriteriaSummary: [
      'Sợ hãi/lo âu về tình huống xã hội bị người khác soi xét.',
      'Sợ hành xử theo cách sẽ bị đánh giá tiêu cực hoặc làm nhục.',
      'Né tránh tình huống xã hội kéo dài từ 6 tháng trở lên.'
    ]
  },
  {
    id: 'panic_disorder',
    name: 'Rối Loạn Hoảng Sợ (Panic Disorder)',
    code: 'DSM-5 300.01 (ICD-10 F41.0)',
    category: 'Rối loạn lo âu',
    chapterId: 5,
    chapterName: 'Rối loạn lo âu (Anxiety)',
    prior: 0.06,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Các cơn hoảng sợ đột ngột, tái diễn ngoài ý muốn với cảm giác sợ hãi tột độ bùng phát trong vài phút kèm triệu chứng tim mạch và thần kinh.',
    differentiationFromNormalStress: 'Cơn hoảng sợ xuất hiện đột ngột không báo trước và không nhất thiết do tác nhân stress, kèm triệu chứng tim đập nhanh dồn dập, vã mồ hôi, sợ chết hoặc mất kiểm soát.',
    dsm5CriteriaSummary: [
      'Cơn hoảng sợ tái diễn bất ngờ đạt đỉnh điểm trong vài phút.',
      'Lo lắng dai dẳng ít nhất 1 tháng về các cơn hoảng sợ tiếp theo hoặc hậu quả của chúng.',
      'Kèm theo cảm giác sợ chết, nghẹt thở, chóng mặt, rung rẩy.'
    ]
  },
  {
    id: 'ocd',
    name: 'Rối Loạn Ám Ảnh Cưỡng Chế (OCD)',
    code: 'DSM-5 300.3 (ICD-10 F42.2)',
    category: 'Rối loạn ám ảnh cưỡng bức',
    chapterId: 6,
    chapterName: 'Rối loạn ám ảnh - cưỡng bức và liên quan',
    prior: 0.06,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Sự xuất hiện của các suy nghĩ ám ảnh xâm nhập không mong muốn và/hoặc hành vi cưỡng bức lặp đi lặp lại nhằm giảm lo âu hoặc ngăn ngừa biến cố.',
    differentiationFromNormalStress: 'Hành vi cưỡng bức (đếm, rửa tay, kiểm tra cửa, sắp xếp) tốn ít nhất 1 giờ mỗi ngày và gây suy giảm chức năng, không phải là tính cẩn thận thông thường.',
    dsm5CriteriaSummary: [
      'Có suy nghĩ ám ảnh xâm nhập không mong muốn gây lo âu lớn.',
      'Thực hiện hành vi cưỡng bức hoặc nghi thức tâm lý để giảm bớt căng thẳng.',
      'Chiếm trên 1 giờ/ngày hoặc gây đau khổ nghiêm trọng.'
    ]
  },
  {
    id: 'ptsd',
    name: 'Rối Loạn Stress Sau Sang Chấn (PTSD)',
    code: 'DSM-5 309.81 (ICD-10 F43.10)',
    category: 'Rối loạn liên quan đến sang chấn',
    chapterId: 7,
    chapterName: 'Rối loạn liên quan chấn thương và stress',
    prior: 0.05,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Phát triển các triệu chứng đặc trưng sau khi trải qua hoặc chứng kiến sự kiện đe dọa tính mạng, bạo lực hoặc sang chấn tâm lý nghiêm trọng.',
    differentiationFromNormalStress: 'Ký ức sang chấn tái hiện không kiểm soát (flashback), ác mộng, né tránh các yếu tố gợi nhớ sang chấn và cảnh giác thần kinh cao độ.',
    dsm5CriteriaSummary: [
      'Tái trải nghiệm sự kiện sang chấn (ác mộng, flashback, phản ứng cơ thể mãnh liệt).',
      'Né tránh kích thích gợi nhớ sang chấn.',
      'Thay đổi tiêu cực về nhận thức và cảm xúc, kích thích thần kinh gia tăng quá mức.'
    ]
  },
  {
    id: 'bipolar',
    name: 'Rối Loạn Lưỡng Cực I & II (Bipolar Spectrum)',
    code: 'DSM-5 296.80 (ICD-10 F31.9)',
    category: 'Rối loạn lưỡng cực',
    chapterId: 3,
    chapterName: 'Rối loạn lưỡng cực và các rối loạn liên quan',
    prior: 0.05,
    originType: 'congenital_neurodevelopmental',
    clinicalDescription: 'Sự luân phiên giữa các giai đoạn hưng cảm / hưng cảm nhẹ (năng lượng tràn trề, tư duy nhanh, ít ngủ) và giai đoạn trầm cảm nặng.',
    differentiationFromNormalStress: 'Có các giai đoạn hưng cảm bất thường (ít ngủ không mệt, tự cao thái quá, tiêu xài hoang phí, bốc đồng) xen kẽ trầm uất, không phụ thuộc vào chu kỳ làm việc.',
    dsm5CriteriaSummary: [
      'Có ít nhất một giai đoạn hưng cảm (Bipolar I) hoặc nhược hưng cảm (Bipolar II).',
      'Giai đoạn trầm cảm chủ yếu kéo dài xen kẽ.',
      'Năng lượng và hoạt động tăng cao bất thường không cần ngủ.'
    ]
  },
  {
    id: 'insomnia_disorder',
    name: 'Rối Loạn Mất Ngủ Lâm Sàng (Insomnia Disorder)',
    code: 'DSM-5 780.52 (ICD-10 G47.00)',
    category: 'Rối loạn thức - ngủ',
    chapterId: 12,
    chapterName: 'Rối loạn thức - ngủ (Sleep-Wake)',
    prior: 0.06,
    originType: 'acquired_stress_trauma',
    clinicalDescription: 'Khó vào giấc ngủ, khó duy trì giấc ngủ hoặc thức giấc quá sớm không thể ngủ lại, xảy ra ít nhất 3 đêm/tuần trong ít nhất 3 tháng.',
    differentiationFromNormalStress: 'Khác với mất ngủ tạm thời do chạy deadline, mất ngủ lâm sàng kéo dài trên 3 tháng ngay cả khi có đủ điều kiện và thời gian ngủ hoàn hảo.',
    dsm5CriteriaSummary: [
      'Không hài lòng về số lượng hoặc chất lượng giấc ngủ (khó vào giấc, hay tỉnh giấc).',
      'Ít nhất 3 đêm mỗi tuần trong tối thiểu 3 tháng.',
      'Gây mệt mỏi, suy giảm sự tập trung và chức năng ban ngày.'
    ]
  },
  {
    id: 'schizophrenia_spectrum',
    name: 'Phổ Tâm Thần Phân Liệt & Loạn Thần (Schizophrenia Spectrum)',
    code: 'DSM-5 295.90 (ICD-10 F20.9)',
    category: 'Phổ tâm thần phân liệt',
    chapterId: 2,
    chapterName: 'Rối loạn phổ tâm thần phân liệt và loạn thần khác',
    prior: 0.03,
    originType: 'congenital_neurodevelopmental',
    clinicalDescription: 'Rối loạn tâm thần nặng đặc trưng bởi hoang tưởng, ảo giác, ngôn ngữ hỗn loạn và suy giảm chức năng kiểm định thực tại.',
    differentiationFromNormalStress: 'Mất khả năng kiểm định thực tại hoàn toàn, xuất hiện ảo thanh/ảo thị, hoang tưởng bị hại hoặc hoang tưởng vĩ cuồng không liên quan thực tế.',
    dsm5CriteriaSummary: [
      'Ảo giác (ảo thanh, ảo thị) và/hoặc hoang tưởng (bị hại, bị theo dõi).',
      'Ngôn ngữ và hành vi hỗn loạn hoặc căng trương lực.',
      'Các triệu chứng âm tính (thu mình, cảm xúc phẳng lặng, mất động lực).'
    ]
  },
  {
    id: 'personality_disorder',
    name: 'Phổ Rối Loạn Nhân Cách (Borderline / Avoidant / OCPD)',
    code: 'DSM-5 301.83 / 301.82 (ICD-10 F60)',
    category: 'Rối loạn nhân cách (Cluster A, B, C)',
    chapterId: 17,
    chapterName: 'Rối loạn nhân cách (Personality)',
    prior: 0.04,
    originType: 'congenital_neurodevelopmental',
    clinicalDescription: 'Mẫu hình trải nghiệm nội tâm và hành vi lâu dài lệch lạc rõ rệt so với chuẩn mực văn hóa, mang tính cứng nhắc và thâm căn cố đế.',
    differentiationFromNormalStress: 'Không phải phản ứng trước stress tạm thời mà là kiểu nhận thức, phản ứng cảm xúc và tương tác xã hội kéo dài từ tuổi vị thành niên.',
    dsm5CriteriaSummary: [
      'Mẫu hình hành vi và cảm xúc ổn định kéo dài từ tuổi trẻ hoặc thanh niên.',
      'Không linh hoạt trong nhiều tình huống cá nhân và xã hội.',
      'Gây căng thẳng lớn hoặc suy giảm trong quan hệ, nghề nghiệp.'
    ]
  }
];
