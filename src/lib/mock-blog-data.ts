// Mock data for blog system

export const mockCategories = [
  {
    id: 1,
    slug: 'medical-technology',
    name_ar: 'التكنولوجيا الطبية',
    name_en: 'Medical Technology',
    description_ar: 'أحدث التطورات في التكنولوجيا الطبية والأجهزة الطبية الحديثة',
    description_en: 'Latest developments in medical technology and modern medical devices',
    order: 1,
  },
  {
    id: 2,
    slug: 'healthcare-management',
    name_ar: 'إدارة الرعاية الصحية',
    name_en: 'Healthcare Management',
    description_ar: 'أفضل الممارسات في إدارة وتشغيل المنشآت الصحية',
    description_en: 'Best practices in healthcare facility management and operations',
    order: 2,
  },
  {
    id: 3,
    slug: 'medical-news',
    name_ar: 'أخبار طبية',
    name_en: 'Medical News',
    description_ar: 'آخر الأخبار والمستجدات في القطاع الصحي',
    description_en: 'Latest news and updates in the healthcare sector',
    order: 3,
  },
  {
    id: 4,
    slug: 'research',
    name_ar: 'أبحاث وتطوير',
    name_en: 'Research & Development',
    description_ar: 'أحدث الأبحاث والدراسات في المجال الطبي',
    description_en: 'Latest research and studies in the medical field',
    order: 4,
  },
  {
    id: 5,
    slug: 'patient-care',
    name_ar: 'رعاية المرضى',
    name_en: 'Patient Care',
    description_ar: 'نصائح وإرشادات لتحسين جودة رعاية المرضى',
    description_en: 'Tips and guidelines for improving patient care quality',
    order: 5,
  },
]

export const mockTags = [
  { id: 1, slug: 'innovation', name_ar: 'الابتكار', name_en: 'Innovation' },
  { id: 2, slug: 'equipment', name_ar: 'المعدات', name_en: 'Equipment' },
  { id: 3, slug: 'standards', name_ar: 'المعايير', name_en: 'Standards' },
  { id: 4, slug: 'training', name_ar: 'التدريب', name_en: 'Training' },
  { id: 5, slug: 'quality', name_ar: 'الجودة', name_en: 'Quality' },
  { id: 6, slug: 'safety', name_ar: 'السلامة', name_en: 'Safety' },
  { id: 7, slug: 'digital', name_ar: 'الرقمنة', name_en: 'Digital' },
  { id: 8, slug: 'sustainability', name_ar: 'الاستدامة', name_en: 'Sustainability' },
]

export const mockAuthors = [
  {
    id: 1,
    name: 'د. أحمد محمد',
    title_ar: 'استشاري إدارة المنشآت الصحية',
    title_en: 'Healthcare Facilities Management Consultant',
    bio_ar: 'خبير في إدارة وتشغيل المنشآت الصحية مع أكثر من 15 عامًا من الخبرة في القطاع الصحي',
    bio_en: 'Expert in healthcare facility management and operations with over 15 years of experience in the healthcare sector',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
    socialLinks: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      email: 'ahmed@alriyadah-medical.org',
    },
  },
  {
    id: 2,
    name: 'د. فاطمة علي',
    title_ar: 'مستشارة تطوير الرعاية الصحية',
    title_en: 'Healthcare Development Consultant',
    bio_ar: 'متخصصة في تطوير أنظمة الرعاية الصحية وتحسين جودة الخدمات الطبية',
    bio_en: 'Specialist in healthcare systems development and medical services quality improvement',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    socialLinks: {
      linkedin: 'https://linkedin.com',
      email: 'fatima@alriyadah-medical.org',
    },
  },
  {
    id: 3,
    name: 'م. خالد حسن',
    title_ar: 'مهندس معماري متخصص في المنشآت الصحية',
    title_en: 'Architect Specialized in Healthcare Facilities',
    bio_ar: 'مهندس معماري بخبرة واسعة في تصميم وتخطيط المستشفيات والمراكز الطبية',
    bio_en: 'Architect with extensive experience in designing and planning hospitals and medical centers',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled',
    socialLinks: {
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
      email: 'khaled@alriyadah-medical.org',
    },
  },
]

export const mockPosts = [
  {
    id: 1,
    slug: 'modern-medical-equipment-standards',
    title_ar: 'معايير المعدات الطبية الحديثة وأهميتها في تحسين جودة الرعاية',
    title_en: 'Modern Medical Equipment Standards and Their Importance in Improving Care Quality',
    excerpt_ar: 'نستعرض في هذا المقال أهم المعايير الدولية للمعدات الطبية الحديثة وكيف تساهم في رفع مستوى الخدمات الصحية المقدمة للمرضى.',
    excerpt_en: 'In this article, we review the most important international standards for modern medical equipment and how they contribute to raising the level of healthcare services provided to patients.',
    content_ar: `<h2 id="introduction">مقدمة</h2>
<p>تلعب المعدات الطبية الحديثة دورًا محوريًا في تحسين جودة الرعاية الصحية المقدمة للمرضى. مع التطور السريع في التكنولوجيا الطبية، أصبح من الضروري الالتزام بمعايير دولية صارمة لضمان سلامة وفعالية هذه المعدات.</p>

<h2 id="international-standards">المعايير الدولية</h2>
<p>تشمل المعايير الدولية للمعدات الطبية عدة جوانب رئيسية:</p>
<ul>
<li>معايير السلامة والأمان</li>
<li>معايير الجودة والأداء</li>
<li>معايير الصيانة والتشغيل</li>
<li>معايير التوثيق والاعتماد</li>
</ul>

<h3 id="safety-standards">معايير السلامة</h3>
<p>تعتبر معايير السلامة من أهم الجوانب التي يجب مراعاتها عند اختيار المعدات الطبية. يجب أن تكون جميع الأجهزة معتمدة من الجهات الرقابية المختصة مثل FDA و CE.</p>

<h3 id="quality-standards">معايير الجودة</h3>
<p>معايير الجودة تضمن أن المعدات تعمل بكفاءة عالية وتقدم نتائج دقيقة. من أهم معايير الجودة المعتمدة:</p>
<ul>
<li>ISO 13485 لأنظمة إدارة الجودة</li>
<li>ISO 14971 لإدارة المخاطر</li>
<li>IEC 60601 للسلامة الكهربائية</li>
</ul>

<h2 id="implementation">التطبيق العملي</h2>
<p>في الريادة الوطنية، نلتزم بتطبيق جميع المعايير الدولية عند توريد وتركيب المعدات الطبية. نعمل مع أفضل المصنعين العالميين لضمان حصول منشآتنا على أحدث التقنيات.</p>

<h3 id="selection-process">عملية الاختيار</h3>
<p>تتضمن عملية اختيار المعدات الطبية عدة مراحل:</p>
<ol>
<li>تحليل احتياجات المنشأة الصحية</li>
<li>مراجعة المواصفات الفنية</li>
<li>التحقق من الشهادات والاعتمادات</li>
<li>اختبار الأداء والجودة</li>
<li>التدريب على الاستخدام والصيانة</li>
</ol>

<h2 id="benefits">الفوائد المحققة</h2>
<p>الالتزام بالمعايير الدولية للمعدات الطبية يحقق فوائد عديدة:</p>
<ul>
<li>تحسين دقة التشخيص والعلاج</li>
<li>زيادة سلامة المرضى والكوادر الطبية</li>
<li>تقليل تكاليف الصيانة والتشغيل</li>
<li>الامتثال للمتطلبات التنظيمية</li>
</ul>

<h2 id="conclusion">الخلاصة</h2>
<p>إن الاستثمار في المعدات الطبية الحديثة المطابقة للمعايير الدولية هو استثمار في مستقبل الرعاية الصحية. نحن في الريادة نؤمن بأهمية هذه المعايير ونعمل على تطبيقها في جميع مشاريعنا.</p>`,
    content_en: `<h2 id="introduction">Introduction</h2>
<p>Modern medical equipment plays a pivotal role in improving the quality of healthcare provided to patients. With the rapid development in medical technology, it has become essential to adhere to strict international standards to ensure the safety and effectiveness of this equipment.</p>

<h2 id="international-standards">International Standards</h2>
<p>International standards for medical equipment include several key aspects:</p>
<ul>
<li>Safety and security standards</li>
<li>Quality and performance standards</li>
<li>Maintenance and operation standards</li>
<li>Documentation and accreditation standards</li>
</ul>

<h3 id="safety-standards">Safety Standards</h3>
<p>Safety standards are among the most important aspects to consider when selecting medical equipment. All devices must be certified by competent regulatory authorities such as FDA and CE.</p>

<h3 id="quality-standards">Quality Standards</h3>
<p>Quality standards ensure that equipment operates efficiently and delivers accurate results. Key approved quality standards include:</p>
<ul>
<li>ISO 13485 for quality management systems</li>
<li>ISO 14971 for risk management</li>
<li>IEC 60601 for electrical safety</li>
</ul>

<h2 id="implementation">Practical Implementation</h2>
<p>At Al-Riyadah Al-Wataniya, we are committed to applying all international standards when supplying and installing medical equipment. We work with the best global manufacturers to ensure our facilities have access to the latest technologies.</p>

<h3 id="selection-process">Selection Process</h3>
<p>The medical equipment selection process includes several stages:</p>
<ol>
<li>Analyzing healthcare facility needs</li>
<li>Reviewing technical specifications</li>
<li>Verifying certificates and accreditations</li>
<li>Testing performance and quality</li>
<li>Training on use and maintenance</li>
</ol>

<h2 id="benefits">Achieved Benefits</h2>
<p>Adhering to international standards for medical equipment achieves numerous benefits:</p>
<ul>
<li>Improving diagnosis and treatment accuracy</li>
<li>Increasing patient and medical staff safety</li>
<li>Reducing maintenance and operational costs</li>
<li>Compliance with regulatory requirements</li>
</ul>

<h2 id="conclusion">Conclusion</h2>
<p>Investing in modern medical equipment that complies with international standards is an investment in the future of healthcare. At Al-Riyadah, we believe in the importance of these standards and work to implement them in all our projects.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
    authorId: 1,
    views: 1250,
    publishedAt: '2024-01-15T10:00:00Z',
    readingTime: 8,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[0]],
    tags: [mockTags[1], mockTags[2], mockTags[4]],
    author: mockAuthors[0],
  },
  {
    id: 2,
    slug: 'healthcare-facility-management-best-practices',
    title_ar: 'أفضل الممارسات في إدارة المنشآت الصحية',
    title_en: 'Best Practices in Healthcare Facility Management',
    excerpt_ar: 'دليل شامل لأفضل الممارسات والأساليب الحديثة في إدارة وتشغيل المنشآت الصحية لتحقيق أعلى مستويات الكفاءة والجودة.',
    excerpt_en: 'A comprehensive guide to best practices and modern methods in managing and operating healthcare facilities to achieve the highest levels of efficiency and quality.',
    content_ar: `<h2 id="overview">نظرة عامة</h2>
<p>إدارة المنشآت الصحية هي عملية معقدة تتطلب خبرة واسعة ومعرفة عميقة بالمعايير الدولية. في هذا المقال، نستعرض أهم الممارسات التي تضمن نجاح إدارة المرافق الصحية.</p>

<h2 id="key-principles">المبادئ الأساسية</h2>
<p>تقوم الإدارة الناجحة للمنشآت الصحية على عدة مبادئ أساسية:</p>

<h3 id="quality-management">إدارة الجودة</h3>
<p>تطبيق نظام شامل لإدارة الجودة يشمل جميع جوانب العمل في المنشأة الصحية.</p>

<h3 id="resource-optimization">تحسين استخدام الموارد</h3>
<p>الاستخدام الأمثل للموارد البشرية والمادية والمالية لتحقيق أفضل النتائج.</p>

<h2 id="operational-excellence">التميز التشغيلي</h2>
<p>يتحقق التميز التشغيلي من خلال:</p>
<ul>
<li>وضع إجراءات عمل واضحة ومحددة</li>
<li>التدريب المستمر للكوادر</li>
<li>استخدام أنظمة معلومات حديثة</li>
<li>المراقبة والتقييم الدوري</li>
</ul>

<h2 id="patient-safety">سلامة المرضى</h2>
<p>سلامة المرضى هي الأولوية القصوى في أي منشأة صحية. يجب وضع بروتوكولات صارمة لضمان:</p>
<ul>
<li>الوقاية من العدوى</li>
<li>سلامة الأدوية</li>
<li>دقة التشخيص والعلاج</li>
<li>إدارة المخاطر</li>
</ul>

<h2 id="conclusion">الخاتمة</h2>
<p>تطبيق أفضل الممارسات في إدارة المنشآت الصحية يساهم في تحسين جودة الخدمات وزيادة رضا المرضى.</p>`,
    content_en: `<h2 id="overview">Overview</h2>
<p>Healthcare facility management is a complex process that requires extensive experience and deep knowledge of international standards. In this article, we review the most important practices that ensure successful healthcare facility management.</p>

<h2 id="key-principles">Key Principles</h2>
<p>Successful healthcare facility management is based on several fundamental principles:</p>

<h3 id="quality-management">Quality Management</h3>
<p>Implementing a comprehensive quality management system that covers all aspects of work in the healthcare facility.</p>

<h3 id="resource-optimization">Resource Optimization</h3>
<p>Optimal use of human, material, and financial resources to achieve the best results.</p>

<h2 id="operational-excellence">Operational Excellence</h2>
<p>Operational excellence is achieved through:</p>
<ul>
<li>Establishing clear and defined work procedures</li>
<li>Continuous staff training</li>
<li>Using modern information systems</li>
<li>Regular monitoring and evaluation</li>
</ul>

<h2 id="patient-safety">Patient Safety</h2>
<p>Patient safety is the top priority in any healthcare facility. Strict protocols must be established to ensure:</p>
<ul>
<li>Infection prevention</li>
<li>Medication safety</li>
<li>Diagnosis and treatment accuracy</li>
<li>Risk management</li>
</ul>

<h2 id="conclusion">Conclusion</h2>
<p>Applying best practices in healthcare facility management contributes to improving service quality and increasing patient satisfaction.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
    authorId: 2,
    views: 980,
    publishedAt: '2024-01-20T14:30:00Z',
    readingTime: 6,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[1]],
    tags: [mockTags[2], mockTags[4], mockTags[5]],
    author: mockAuthors[1],
  },
  {
    id: 3,
    slug: 'digital-transformation-healthcare',
    title_ar: 'التحول الرقمي في القطاع الصحي: الفرص والتحديات',
    title_en: 'Digital Transformation in Healthcare: Opportunities and Challenges',
    excerpt_ar: 'استكشاف آفاق التحول الرقمي في القطاع الصحي وكيف يمكن الاستفادة من التقنيات الحديثة لتحسين الخدمات الطبية.',
    excerpt_en: 'Exploring digital transformation prospects in healthcare and how modern technologies can be leveraged to improve medical services.',
    content_ar: `<h2 id="digital-era">عصر التحول الرقمي</h2>
<p>يشهد القطاع الصحي تحولاً رقمياً شاملاً يؤثر على جميع جوانب الرعاية الصحية من التشخيص إلى العلاج والمتابعة.</p>

<h2 id="key-technologies">التقنيات الرئيسية</h2>
<h3 id="electronic-records">السجلات الطبية الإلكترونية</h3>
<p>تحويل السجلات الورقية إلى نظام إلكتروني متكامل يسهل الوصول إلى معلومات المرضى.</p>

<h3 id="telemedicine">الطب عن بعد</h3>
<p>تقديم الاستشارات الطبية والمتابعة عن بعد باستخدام تقنيات الاتصال الحديثة.</p>

<h2 id="benefits">الفوائد المحققة</h2>
<ul>
<li>تحسين كفاءة العمل</li>
<li>تقليل الأخطاء الطبية</li>
<li>سهولة الوصول إلى المعلومات</li>
<li>تحسين تجربة المريض</li>
</ul>

<h2 id="challenges">التحديات</h2>
<p>رغم الفوائد الكبيرة، يواجه التحول الرقمي عدة تحديات:</p>
<ul>
<li>التكلفة الأولية للتطبيق</li>
<li>الحاجة للتدريب المكثف</li>
<li>أمن المعلومات والخصوصية</li>
<li>مقاومة التغيير</li>
</ul>

<h2 id="future">المستقبل</h2>
<p>مستقبل الرعاية الصحية يعتمد بشكل كبير على نجاح التحول الرقمي وتبني التقنيات الحديثة.</p>`,
    content_en: `<h2 id="digital-era">The Digital Era</h2>
<p>The healthcare sector is experiencing a comprehensive digital transformation affecting all aspects of healthcare from diagnosis to treatment and follow-up.</p>

<h2 id="key-technologies">Key Technologies</h2>
<h3 id="electronic-records">Electronic Medical Records</h3>
<p>Converting paper records to an integrated electronic system that facilitates access to patient information.</p>

<h3 id="telemedicine">Telemedicine</h3>
<p>Providing medical consultations and remote follow-up using modern communication technologies.</p>

<h2 id="benefits">Achieved Benefits</h2>
<ul>
<li>Improving work efficiency</li>
<li>Reducing medical errors</li>
<li>Easy access to information</li>
<li>Improving patient experience</li>
</ul>

<h2 id="challenges">Challenges</h2>
<p>Despite the significant benefits, digital transformation faces several challenges:</p>
<ul>
<li>Initial implementation cost</li>
<li>Need for intensive training</li>
<li>Information security and privacy</li>
<li>Resistance to change</li>
</ul>

<h2 id="future">The Future</h2>
<p>The future of healthcare greatly depends on the success of digital transformation and adoption of modern technologies.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    authorId: 1,
    views: 1420,
    publishedAt: '2024-01-25T09:15:00Z',
    readingTime: 7,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[0]],
    tags: [mockTags[0], mockTags[6]],
    author: mockAuthors[0],
  },
  {
    id: 4,
    slug: 'hospital-design-principles',
    title_ar: 'مبادئ تصميم المستشفيات الحديثة',
    title_en: 'Modern Hospital Design Principles',
    excerpt_ar: 'نظرة شاملة على المبادئ الأساسية لتصميم المستشفيات والمنشآت الطبية وفق أحدث المعايير العالمية.',
    excerpt_en: 'A comprehensive look at the fundamental principles of hospital and medical facility design according to the latest international standards.',
    content_ar: `<h2 id="introduction">المقدمة</h2>
<p>تصميم المستشفيات علم وفن يجمع بين الوظيفية والجمال مع مراعاة احتياجات المرضى والكوادر الطبية.</p>

<h2 id="design-principles">المبادئ الأساسية</h2>
<h3 id="patient-centered">التصميم المتمحور حول المريض</h3>
<p>وضع احتياجات المريض في صميم عملية التصميم لخلق بيئة مريحة وداعمة للشفاء.</p>

<h3 id="functional-spaces">المساحات الوظيفية</h3>
<p>تخطيط المساحات بطريقة تسهل حركة المرضى والموظفين وتحسن كفاءة العمل.</p>

<h2 id="safety-considerations">اعتبارات السلامة</h2>
<ul>
<li>مخارج الطوارئ الواضحة</li>
<li>أنظمة الحماية من الحريق</li>
<li>التهوية المناسبة</li>
<li>الإضاءة الكافية</li>
</ul>

<h2 id="sustainability">الاستدامة</h2>
<p>دمج مبادئ التصميم المستدام للحد من الأثر البيئي وتقليل تكاليف التشغيل.</p>

<h2 id="technology-integration">دمج التكنولوجيا</h2>
<p>تصميم بنية تحتية قادرة على استيعاب أحدث التقنيات الطبية والرقمية.</p>`,
    content_en: `<h2 id="introduction">Introduction</h2>
<p>Hospital design is a science and art that combines functionality and aesthetics while considering the needs of patients and medical staff.</p>

<h2 id="design-principles">Fundamental Principles</h2>
<h3 id="patient-centered">Patient-Centered Design</h3>
<p>Putting patient needs at the heart of the design process to create a comfortable and supportive healing environment.</p>

<h3 id="functional-spaces">Functional Spaces</h3>
<p>Planning spaces in a way that facilitates patient and staff movement and improves work efficiency.</p>

<h2 id="safety-considerations">Safety Considerations</h2>
<ul>
<li>Clear emergency exits</li>
<li>Fire protection systems</li>
<li>Proper ventilation</li>
<li>Adequate lighting</li>
</ul>

<h2 id="sustainability">Sustainability</h2>
<p>Integrating sustainable design principles to reduce environmental impact and lower operational costs.</p>

<h2 id="technology-integration">Technology Integration</h2>
<p>Designing infrastructure capable of accommodating the latest medical and digital technologies.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800',
    authorId: 3,
    views: 856,
    publishedAt: '2024-02-01T11:00:00Z',
    readingTime: 9,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[3]],
    tags: [mockTags[0], mockTags[7]],
    author: mockAuthors[2],
  },
  {
    id: 5,
    slug: 'medical-training-programs',
    title_ar: 'برامج التدريب الطبي المتخصصة',
    title_en: 'Specialized Medical Training Programs',
    excerpt_ar: 'أهمية برامج التدريب المتخصصة في تطوير مهارات الكوادر الطبية ورفع كفاءة الخدمات الصحية.',
    excerpt_en: 'The importance of specialized training programs in developing medical staff skills and improving healthcare services efficiency.',
    content_ar: `<h2 id="training-importance">أهمية التدريب</h2>
<p>التدريب المستمر للكوادر الطبية هو حجر الأساس لتقديم رعاية صحية متميزة.</p>

<h2 id="program-types">أنواع البرامج</h2>
<h3 id="technical-training">التدريب التقني</h3>
<p>تدريب على استخدام المعدات والأجهزة الطبية الحديثة.</p>

<h3 id="clinical-training">التدريب السريري</h3>
<p>تطوير المهارات السريرية من خلال الممارسة العملية.</p>

<h2 id="certification">الشهادات والاعتماد</h2>
<p>نقدم برامج تدريبية معتمدة من جهات محلية ودولية.</p>

<h2 id="outcomes">النتائج المحققة</h2>
<ul>
<li>تحسين جودة الرعاية</li>
<li>زيادة رضا المرضى</li>
<li>تقليل الأخطاء الطبية</li>
<li>رفع الكفاءة المهنية</li>
</ul>`,
    content_en: `<h2 id="training-importance">Importance of Training</h2>
<p>Continuous training of medical staff is the cornerstone of providing excellent healthcare.</p>

<h2 id="program-types">Program Types</h2>
<h3 id="technical-training">Technical Training</h3>
<p>Training on using modern medical equipment and devices.</p>

<h3 id="clinical-training">Clinical Training</h3>
<p>Developing clinical skills through practical practice.</p>

<h2 id="certification">Certification and Accreditation</h2>
<p>We offer training programs accredited by local and international bodies.</p>

<h2 id="outcomes">Achieved Outcomes</h2>
<ul>
<li>Improving care quality</li>
<li>Increasing patient satisfaction</li>
<li>Reducing medical errors</li>
<li>Enhancing professional competence</li>
</ul>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    authorId: 2,
    views: 734,
    publishedAt: '2024-02-05T15:45:00Z',
    readingTime: 5,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[4]],
    tags: [mockTags[3], mockTags[4]],
    author: mockAuthors[1],
  },
  // Arabic-only posts
  {
    id: 6,
    slug: 'yemen-healthcare-challenges-ar',
    title_ar: 'التحديات والفرص في القطاع الصحي اليمني',
    title_en: null,
    excerpt_ar: 'نظرة متعمقة على واقع القطاع الصحي في اليمن والفرص المتاحة لتطويره رغم التحديات.',
    excerpt_en: null,
    content_ar: `<h2 id="current-situation">الوضع الراهن</h2>
<p>يواجه القطاع الصحي في اليمن تحديات كبيرة نتيجة الظروف الاستثنائية التي تمر بها البلاد.</p>

<h2 id="main-challenges">التحديات الرئيسية</h2>
<ul>
<li>نقص المعدات والأدوية</li>
<li>هجرة الكوادر الطبية المؤهلة</li>
<li>تدهور البنية التحتية</li>
<li>محدودية التمويل</li>
</ul>

<h2 id="opportunities">الفرص المتاحة</h2>
<p>رغم التحديات، هناك فرص كبيرة لتطوير القطاع من خلال:</p>
<ul>
<li>الشراكات مع المنظمات الدولية</li>
<li>تطبيق حلول مبتكرة ومنخفضة التكلفة</li>
<li>الاستفادة من التطبيب عن بعد</li>
<li>تدريب الكوادر المحلية</li>
</ul>

<h2 id="alriyadah-role">دور الريادة</h2>
<p>تعمل الريادة الوطنية على دعم القطاع الصحي من خلال توفير المعدات وإدارة المنشآت وتدريب الكوادر.</p>`,
    content_en: null,
    isArabic: true,
    isEnglish: false,
    featuredImage: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800',
    authorId: 1,
    views: 1890,
    publishedAt: '2024-02-10T08:30:00Z',
    readingTime: 6,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[2]],
    tags: [mockTags[4], mockTags[5]],
    author: mockAuthors[0],
  },
  // English-only posts
  {
    id: 7,
    slug: 'international-healthcare-partnerships',
    title_ar: null,
    title_en: 'Building Successful International Healthcare Partnerships',
    excerpt_ar: null,
    excerpt_en: 'Guidelines for establishing and maintaining effective partnerships with international healthcare organizations.',
    content_en: `<h2 id="partnership-importance">Why Partnerships Matter</h2>
<p>International partnerships in healthcare bring valuable expertise, resources, and best practices to local contexts.</p>

<h2 id="success-factors">Key Success Factors</h2>
<ul>
<li>Shared vision and goals</li>
<li>Clear communication channels</li>
<li>Mutual respect and trust</li>
<li>Defined roles and responsibilities</li>
</ul>

<h2 id="implementation">Implementation Strategy</h2>
<h3 id="initial-phase">Initial Phase</h3>
<p>Establishing common ground and understanding partner expectations.</p>

<h3 id="execution-phase">Execution Phase</h3>
<p>Implementing agreed-upon projects with regular monitoring and evaluation.</p>

<h2 id="challenges">Common Challenges</h2>
<p>Cultural differences, communication barriers, and resource constraints can pose challenges to international partnerships.</p>

<h2 id="our-experience">Our Experience</h2>
<p>Al-Riyadah has successfully partnered with numerous international organizations including WHO, UNICEF, and various NGOs.</p>`,
    content_ar: null,
    isArabic: false,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800',
    authorId: 2,
    views: 645,
    publishedAt: '2024-02-15T10:00:00Z',
    readingTime: 7,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[1]],
    tags: [mockTags[2], mockTags[4]],
    author: mockAuthors[1],
  },
  {
    id: 8,
    slug: 'patient-safety-protocols',
    title_ar: 'بروتوكولات سلامة المرضى في المنشآت الصحية',
    title_en: 'Patient Safety Protocols in Healthcare Facilities',
    excerpt_ar: 'دليل شامل لتطبيق بروتوكولات سلامة المرضى وأفضل الممارسات لضمان بيئة آمنة.',
    excerpt_en: 'A comprehensive guide to implementing patient safety protocols and best practices to ensure a safe environment.',
    content_ar: `<h2 id="safety-culture">ثقافة السلامة</h2>
<p>بناء ثقافة السلامة يبدأ من القيادة وينتشر في جميع مستويات المنشأة الصحية.</p>

<h2 id="essential-protocols">البروتوكولات الأساسية</h2>
<h3 id="identification">التعريف الدقيق للمرضى</h3>
<p>استخدام طرق متعددة للتحقق من هوية المريض قبل أي إجراء طبي.</p>

<h3 id="medication-safety">سلامة الدواء</h3>
<p>إجراءات صارمة لصرف وإعطاء الأدوية وتجنب الأخطاء الدوائية.</p>

<h2 id="infection-control">مكافحة العدوى</h2>
<p>بروتوكولات شاملة للحد من انتشار العدوى داخل المنشأة.</p>

<h2 id="incident-reporting">الإبلاغ عن الحوادث</h2>
<p>نظام فعال للإبلاغ عن الحوادث والأحداث الضارة لتحليلها ومنع تكرارها.</p>`,
    content_en: `<h2 id="safety-culture">Safety Culture</h2>
<p>Building a safety culture starts from leadership and spreads across all levels of the healthcare facility.</p>

<h2 id="essential-protocols">Essential Protocols</h2>
<h3 id="identification">Accurate Patient Identification</h3>
<p>Using multiple methods to verify patient identity before any medical procedure.</p>

<h3 id="medication-safety">Medication Safety</h3>
<p>Strict procedures for dispensing and administering medications to avoid drug errors.</p>

<h2 id="infection-control">Infection Control</h2>
<p>Comprehensive protocols to limit the spread of infection within the facility.</p>

<h2 id="incident-reporting">Incident Reporting</h2>
<p>An effective system for reporting incidents and adverse events to analyze and prevent recurrence.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800',
    authorId: 2,
    views: 1125,
    publishedAt: '2024-02-18T13:20:00Z',
    readingTime: 8,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[4]],
    tags: [mockTags[5], mockTags[4]],
    author: mockAuthors[1],
  },
  {
    id: 9,
    slug: 'sustainable-healthcare-facilities',
    title_ar: 'المنشآت الصحية المستدامة: نحو مستقبل أخضر',
    title_en: 'Sustainable Healthcare Facilities: Towards a Green Future',
    excerpt_ar: 'استكشاف مفاهيم الاستدامة في تصميم وإدارة المنشآت الصحية وأثرها على البيئة والتكاليف.',
    excerpt_en: 'Exploring sustainability concepts in healthcare facility design and management and their impact on environment and costs.',
    content_ar: `<h2 id="sustainability-concept">مفهوم الاستدامة</h2>
<p>الاستدامة في المنشآت الصحية تعني تقليل الأثر البيئي وتحسين كفاءة استخدام الموارد.</p>

<h2 id="green-design">التصميم الأخضر</h2>
<h3 id="energy-efficiency">كفاءة الطاقة</h3>
<p>استخدام أنظمة الإضاءة والتكييف الموفرة للطاقة والطاقة المتجددة.</p>

<h3 id="water-conservation">ترشيد المياه</h3>
<p>تطبيق تقنيات توفير المياه وإعادة استخدامها بطرق آمنة.</p>

<h2 id="waste-management">إدارة النفايات</h2>
<p>نظام شامل لفرز ومعالجة النفايات الطبية والعامة بطريقة آمنة.</p>

<h2 id="economic-benefits">الفوائد الاقتصادية</h2>
<ul>
<li>خفض تكاليف التشغيل</li>
<li>تحسين الكفاءة</li>
<li>زيادة عمر المبنى</li>
<li>تحسين بيئة العمل</li>
</ul>`,
    content_en: `<h2 id="sustainability-concept">Sustainability Concept</h2>
<p>Sustainability in healthcare facilities means reducing environmental impact and improving resource use efficiency.</p>

<h2 id="green-design">Green Design</h2>
<h3 id="energy-efficiency">Energy Efficiency</h3>
<p>Using energy-efficient lighting and HVAC systems and renewable energy sources.</p>

<h3 id="water-conservation">Water Conservation</h3>
<p>Implementing water-saving technologies and safe water reuse methods.</p>

<h2 id="waste-management">Waste Management</h2>
<p>A comprehensive system for sorting and treating medical and general waste safely.</p>

<h2 id="economic-benefits">Economic Benefits</h2>
<ul>
<li>Reducing operational costs</li>
<li>Improving efficiency</li>
<li>Extending building lifespan</li>
<li>Improving work environment</li>
</ul>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800',
    authorId: 3,
    views: 892,
    publishedAt: '2024-02-22T09:00:00Z',
    readingTime: 7,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[3]],
    tags: [mockTags[7], mockTags[0]],
    author: mockAuthors[2],
  },
  {
    id: 10,
    slug: 'healthcare-quality-indicators',
    title_ar: 'مؤشرات جودة الرعاية الصحية وطرق قياسها',
    title_en: 'Healthcare Quality Indicators and Measurement Methods',
    excerpt_ar: 'شرح مفصل لأهم مؤشرات الجودة في الرعاية الصحية وكيفية قياسها وتحسينها.',
    excerpt_en: 'Detailed explanation of the most important quality indicators in healthcare and how to measure and improve them.',
    content_ar: `<h2 id="quality-indicators">مؤشرات الجودة</h2>
<p>مؤشرات الجودة هي أدوات قياس موضوعية تساعد في تقييم وتحسين أداء المنشآت الصحية.</p>

<h2 id="main-indicators">المؤشرات الرئيسية</h2>
<h3 id="clinical-indicators">المؤشرات السريرية</h3>
<p>تقيس جودة الرعاية المباشرة المقدمة للمرضى.</p>

<h3 id="operational-indicators">المؤشرات التشغيلية</h3>
<p>تقيس كفاءة العمليات والخدمات الإدارية.</p>

<h2 id="measurement-methods">طرق القياس</h2>
<ul>
<li>المراجعة الدورية للملفات</li>
<li>استطلاعات رضا المرضى</li>
<li>تحليل البيانات الإحصائية</li>
<li>المراجعة الخارجية</li>
</ul>

<h2 id="improvement">التحسين المستمر</h2>
<p>استخدام نتائج القياس لوضع خطط تحسين مستمرة ومراقبة التقدم.</p>`,
    content_en: `<h2 id="quality-indicators">Quality Indicators</h2>
<p>Quality indicators are objective measurement tools that help evaluate and improve healthcare facility performance.</p>

<h2 id="main-indicators">Main Indicators</h2>
<h3 id="clinical-indicators">Clinical Indicators</h3>
<p>Measure the quality of direct patient care.</p>

<h3 id="operational-indicators">Operational Indicators</h3>
<p>Measure the efficiency of operations and administrative services.</p>

<h2 id="measurement-methods">Measurement Methods</h2>
<ul>
<li>Periodic file reviews</li>
<li>Patient satisfaction surveys</li>
<li>Statistical data analysis</li>
<li>External audits</li>
</ul>

<h2 id="improvement">Continuous Improvement</h2>
<p>Using measurement results to develop continuous improvement plans and monitor progress.</p>`,
    isArabic: true,
    isEnglish: true,
    featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    authorId: 1,
    views: 1045,
    publishedAt: '2024-02-25T11:30:00Z',
    readingTime: 6,
    status: 'published',
    seoTitle_ar: undefined,
    seoTitle_en: undefined,
    seoDescription_ar: undefined,
    seoDescription_en: undefined,
    seoKeywords: undefined,
    categories: [mockCategories[1]],
    tags: [mockTags[4], mockTags[2]],
    author: mockAuthors[0],
  },
]

// Helper functions to get data
export function getAllPosts() {
  return mockPosts.filter(post => post.status === 'published')
}

export function getPostBySlug(slug: string) {
  return mockPosts.find(post => post.slug === slug && post.status === 'published')
}

export function getPostsByCategory(categoryId: number) {
  return mockPosts.filter(
    post => post.status === 'published' && post.categories?.some(cat => cat.id === categoryId)
  )
}

export function getPostsByLocale(locale: string) {
  return mockPosts.filter(post => {
    if (post.status !== 'published') return false
    if (locale === 'ar') return post.isArabic
    if (locale === 'en') return post.isEnglish
    return true
  })
}

export function getRelatedPosts(postId: number, categoryId?: number, limit: number = 3) {
  return mockPosts
    .filter(post => 
      post.id !== postId && 
      post.status === 'published' &&
      (!categoryId || post.categories?.some(cat => cat.id === categoryId))
    )
    .slice(0, limit)
}

