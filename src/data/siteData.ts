import type {
  AwardItem,
  EdgeStep,
  FooterColumn,
  InstructorItem,
  MasterclassItem,
  PartnerLogo,
  ProgramCarouselSection,
  StudyAbroadCountry,
  TestimonialItem,
  VerticalItem,
} from '../types';

export const HERO_DATA = {
  videoUrl: '/assets/aistudio/1229.mp4',
  posterUrl: '',
  headline: 'For Your Every Next',
  cues: ['Ambition', 'Skill', 'Opportunity', 'Promotion', 'Business', 'Big Move'],
  searchPlaceholder: "Tell us what you're looking to learn...",
  trendingSearches: [
    'microsoft gen ai program',
    'study abroad',
    'mba course',
    'data science',
    'digital marketing',
  ],
  quickChips: [
    { label: 'Agentic AI', query: 'Agentic AI', target: 'trending-ai' },
    { label: 'Artificial Intelligence', query: 'AI', target: 'trending-ai' },
    { label: 'Doctorate', query: 'Doctor', target: 'leadership-roles' },
    { label: 'Study Abroad', query: 'Study Abroad', target: 'study-abroad' },
    { label: 'Machine Learning', query: 'Machine Learning', target: 'popular-programs' },
    { label: 'IIT/IIM Courses', query: 'IIIT', target: 'trending-ai' },
    { label: 'Data Science', query: 'Data Science', target: 'popular-programs' },
    { label: 'MBA', query: 'MBA', target: 'popular-programs' },
    { label: 'Marketing', query: 'Marketing', target: 'popular-programs' },
    { label: 'Management', query: 'Management', target: 'leadership-roles' },
  ],
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    "name": "IIMK",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/IIMK%201-c8e83c27541a492d928196c0633d4a2b.svg"
  },
  {
    "name": "Microsoft",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Microsoft-f68abb44f6104e88b10167406d1af4dd.svg"
  },
  {
    "name": "Duke",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Duke_University_logo%201-1608efb117e2466e8401ba4ed13c9a99.svg"
  },
  {
    "name": "Myntra",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Myntra-9ccc730dd8da44ffad66eb7895bdf384.svg"
  },
  {
    "name": "espn",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Espn-f54eeeee17074daf8fae3b68c2e6ac60.svg"
  },
  {
    "name": "IIITB",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/IIITB-7c681a07f13c44c0be3ee5703033b203.svg"
  },
  {
    "name": "MSU",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Michigan-94f511e0a80f4aeebf2b2ac1a5cb7930.svg"
  },
  {
    "name": "Flipkart",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/FLipkart-394c40e7a5e247119b058394d3d814d5.svg"
  },
  {
    "name": "GGU",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/GGU%201-a14857c54bd247778f25bc378fdbb9b6.svg"
  },
  {
    "name": "Jio",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Jio-a7461b75d47a4dfc919e7b70d18ea8c8.svg"
  },
  {
    "name": "OLA",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Ola-17dd0c583618439d80aecb8a171a437d.svg"
  },
  {
    "name": "Drexel",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Drexel%20Uni-2cf6f9b57f8f460281a9147b7ba7e800.svg"
  },
  {
    "name": "IMT",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/IMT-97f4e6a00625473a8ff615a88124f2d8.svg"
  },
  {
    "name": "PMI3",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/PMI3-dbd9ee6ef0514235a54986bb6518728f.svg"
  },
  {
    "name": "Northeastern",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Northeastern%20Uni-dc2bdbb3fbee4032af399d6975a994f0.svg"
  },
  {
    "name": "ABS",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20ABS-632ee2a174d146cabac7736e5bc58965.svg"
  },
  {
    "name": "Visa",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/VISA-269ac38bd5684f2680056a5c9a184e43.svg"
  },
  {
    "name": "AWS",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/AWS12-6e504981a1c140a99d63fa7f059820cf.svg"
  },
  {
    "name": "Liverpool John Moores University",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Liverpool%20John%20Moores%201-43fe7c4fe8ee4f11b40a48066fa24ffb.svg"
  },
  {
    "name": "BIMTECH",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/BIMTECH%201-2b1811b8bdb44c72a15e88ced51ade6a.svg"
  },
  {
    "name": "ISM",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20ISM-68750fb6b38542c2830a281db330cbad.svg"
  },
  {
    "name": "Colorado",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Colorado%20State%20Uni-b6a3101b6af14fa8ac6d67b3d734a903.svg"
  },
  {
    "name": "EMLV",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20EMLV-d8130d9ddf204c5fb84bd8be80228add.svg"
  },
  {
    "name": "ESDES",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20ESDES-19ba39875c6b4215ad28aafbdfdaa02d.svg"
  },
  {
    "name": "Clark",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Clark%20Uni-4a764a0ce1314d5b8aa0ecd7c4df6de6.svg"
  },
  {
    "name": "Macquarie",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Macquarie-fce9b995b77b432a9bbf7c49741cf1c8.svg"
  },
  {
    "name": "Kedge",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20KEDGE-1e4f2d0967ae403b9cef1e25f55b4dc3.svg"
  },
  {
    "name": "PSB",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20PSB-332f71855f074972b7ae96482e43db7c.svg"
  },
  {
    "name": "Illinois",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Illinois%20Tech-23f4144601794d8aa34e8e972e8c3c6d.svg"
  },
  {
    "name": "Excelia",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20Excelia-0ec9d76e54c6487c82711ad9b3d5026d.svg"
  },
  {
    "name": "SUNY",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Copy%20of%20SUNY-d531f9a4603940b3b00e95ebcad8f0e5.svg"
  },
  {
    "name": "Scaled Agile",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Scaled%20Agile,%20Inc2-035efc5859a6435eb0a7c10828c48036.svg"
  },
  {
    "name": "EC-Council",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/EC%20Council7-201704efb16449c6aca12a030d570a6e.svg"
  },
  {
    "name": "IIBA",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/IIBA8-ec83718eca73404198aa6ced93ba7a81.svg"
  },
  {
    "name": "PeopleCert",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/PeopleCert4-8712ba659b7f4f49b11d289674fa236b.svg"
  },
  {
    "name": "scrum",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Scrum_org10-47f6062fdaa743e88a916af630fe59b2.svg"
  },
  {
    "name": "Axelos",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Axelos5-d758428520834d08a9c31aa0b95c834e.svg"
  },
  {
    "name": "IASSC6",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/IASSC6-b698af933e9f43a992c19e7612b72fb7.svg"
  },
  {
    "name": "Devops",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/DevOps%20Institute14-daa72d53110444c6af57758004ceb5dc.svg"
  },
  {
    "name": "Scrum Alliance",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Scrum%20Alliance1-ce077ba9fca540ba98b1ec20bbbf7714.svg"
  },
  {
    "name": "Kanban",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Kanban%20University11-1721ab6a7d094c07a4da11791cc26d8f.svg"
  },
  {
    "name": "ICAgile",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/ICAgile9-7a17b9f96fc24b86bff580a6dca3b628.svg"
  }
];

export const TRENDING_SECTION: ProgramCarouselSection = {
  "id": "trending-ai",
  "preTitle": "TRENDING COURSES",
  "titlePrefix": "Get Future-Ready with ",
  "titleHighlight": "AI",
  "isDark": true,
  "bgImage": "https://d14b9ctw0m6fid.cloudfront.net/image-generative-776c2b1a24054e9395f6f24b934747a4.png",
  "programs": [
    {
      "id": "68e5fb87f383c9867e6af480",
      "name": "EPGP in Applied AI and Agentic AI",
      "universityName": "IIIT Bangalore",
      "programType": "Certification",
      "duration": "7",
      "qualification": "Pursuing Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/8e899810-3f2b-432e-90fc-a725fee57cb1/EPGP_Applied_AI_and_Agentic_AI_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/applied-ai-and-agentic-ai-executive-pgp-certification-iiitb/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-star",
          "label": "Building AI Agent"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "6a15350a33a25f9ed72d6914",
      "name": "Certificate Programme in General Management for Young Leaders (YLP) from IIMB",
      "universityName": "IIM Bangalore",
      "programType": "Certification",
      "duration": "11",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "POPULAR",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIM-B-c1185898c01e430b89be63c5a970167d.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/HRM%20EPGP%20-%20LIBA_WhomWillYouLearnFrom%20_IIMBLogo_Desktop-c4583c3894d04aebb58c5a3a92a09076.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/e0356ed2-2bd2-41b4-a705-f43688402798/IIM_Bangalore_Certificate_in_General_Management_for_Young_Leaders_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/iim-bangalore-general-management-certificate-for-young-leaders/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "11 Months"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "6a7d89c126a7e0b159a80383",
      "name": "Executive Post Graduate Programme in Forward Deployed AI Engineering",
      "universityName": "IIIT Bangalore",
      "programType": "Executive PG Program",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/b7304152-4cfe-4cbe-a317-4043e0ba5004/IIIT_Bangalore_Executive_Post_Graduate_Programme_in_Forward_Deployed_AI_Engineering_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/forward-deployed-ai-engineering-executive-pg-certificate-iiit-bangalore/",
      "pointers": [
        {
          "icon": "icon-calendar",
          "label": "6 Months"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "6ae9cec1823ac6d1b84c9ef4",
      "name": "Executive Post Graduate Certificate in Quantum Computing & AI",
      "universityName": "IIT Kharagpur",
      "programType": "Certification",
      "duration": "",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIT-KGP-59efd6454c304f43844f84fe0c485852.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Logo%20(6)%20(2)-db0b6f38da9c485faf76e366793c9b9e.webp",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/85497f7d-fbfe-42e9-869d-ede50a74dae2/Quantum_Computing_and_AI_Program_Brochure+(3).pdf",
      "redirectUrl": "https://www.upgrad.com/executive-post-graduate-certificate-in-quantum-computing-and-ai-iit-kharagpur/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certificate"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "6a46263272ddd6939087a975",
      "name": "EPGC in Building AI Products, Systems & Services",
      "universityName": "IIT Kharagpur",
      "programType": "Executive PG Program",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "POPULAR",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIT-KGP-59efd6454c304f43844f84fe0c485852.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Logo%20(6)%20(2)-db0b6f38da9c485faf76e366793c9b9e.webp",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/14eceeec-ae33-4eba-959c-4d67a9e3f9c7/IIT_Kharagpur_EPGC_in_Building_AI_Products%2C_Systems_%26_Services_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/executive-post-graduate-certificate-in-building-ai-products-services/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Executive Post Graduate Certificate"
        },
        {
          "icon": "icon-calendar",
          "label": "6 Months"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "69d6441fa1aabd2524a07c3e",
      "name": "Executive Post Graduate Certificate in AI-Native Software Engineering - IIT Kharagpur",
      "universityName": "IIT Kharagpur",
      "programType": "Executive Post Graduate Certificate",
      "duration": "8",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "POPULAR",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIT-KGP-59efd6454c304f43844f84fe0c485852.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Logo%20(6)%20(2)-db0b6f38da9c485faf76e366793c9b9e.webp",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/847a489d-3c6d-4767-94b5-6b38a091ca3b/IIT_Kharagpur_EPGC_in_AI-Native_Software_Engineering_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/executive-post-graduate-in-ai-native-software-engineering/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Executive Post Graduate Certificate"
        },
        {
          "icon": "icon-calendar",
          "label": "8 Months"
        }
      ],
      "category": "AI & Agentic AI"
    },
    {
      "id": "650d441e0a971ccafc1640f7",
      "name": "Executive Diploma in DS & AI",
      "universityName": "IIIT Bangalore",
      "programType": "Executive PG Program",
      "duration": "12",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "360\u00b0 Career Support",
      "programTag": "",
      "programHighlight": "360\u00b0 Career Support",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/db84a65e-70a0-40fd-af3a-de926bf993c9/IIITB_ED_DS_AI_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/data-science-pgd-iiitb/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Executive Diploma"
        },
        {
          "icon": "icon-calendar",
          "label": "12 Months"
        },
        {
          "icon": "icon-star",
          "label": "Complimentary Python Bootcamp"
        }
      ],
      "category": "AI & Agentic AI"
    }
  ]
};

export const POPULAR_SECTION: ProgramCarouselSection = {
  "id": "popular-programs",
  "preTitle": "",
  "titlePrefix": "Explore our ",
  "titleHighlight": "most popular programs",
  "isDark": false,
  "bgImage": "",
  "programs": [
    {
      "id": "652e6b4fdc694d6062b1f5be",
      "name": "Executive Diploma in Machine Learning and AI",
      "universityName": "IIIT Bangalore",
      "programType": "Executive PG Program",
      "duration": "12",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "360\u00b0 Career Support",
      "programTag": "BESTSELLER",
      "programHighlight": "360\u00b0 Career Support",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/4d8be0f5-53c7-4dda-98a4-ebdf3f9eef99/IIITB_ED_ML_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/machine-learning-ai-pgd-iiitb/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Executive Diploma"
        },
        {
          "icon": "icon-calendar",
          "label": "12 Months"
        },
        {
          "icon": "icon-star",
          "label": "Learn Generative AI developement"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "6a4e329733e6ed1cc41908ec",
      "name": "MBA from Paris School of Business with Certification from IIM Lucknow",
      "universityName": "PSB MBA + IIML Certification",
      "programType": "Master's Degree",
      "duration": "18",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Logo%20(19)%20(1)-32314766efcc4976811101958481784a.webp",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Logo%20(19)%20(1)-32314766efcc4976811101958481784a.webp",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/4e58c95e-704f-4bec-b8f0-4d600f3c61c0/IIM_Lucknow_%26_PSB_MBA_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/mba-paris-school-of-business-with-certification-from-iim-lucknow/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Master's Degree"
        },
        {
          "icon": "icon-calendar",
          "label": "18 Months"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "652e7bbadc694d6062b1f614",
      "name": "Advanced Certificate in AI-Powered Digital Marketing & Communication from MICA",
      "universityName": "MICA",
      "programType": "Certification",
      "duration": "4",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "MICA Executive Alumni Status",
      "programTag": "BESTSELLER",
      "programHighlight": "MICA Executive Alumni Status",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/MICA-add7fee8c2424327b0ce8afb51d96e4d.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/uni-cards-logos/Marketing_UniLogo_Dweb/Marketing_ProgromLogo_Dweb_MICA.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/81a4cc9f-7452-4684-b577-5b24573f20d4/DM_MICA_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/mica-advanced-certificate-ai-powered-digital-marketing-and-communication/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-award-02",
          "label": "5 Specialisation"
        },
        {
          "icon": "icon-star",
          "label": "1-1 Mentorship & Job Support"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "650d441e0a971ccafc1640f7",
      "name": "Executive Diploma in DS & AI",
      "universityName": "IIIT Bangalore",
      "programType": "Executive PG Program",
      "duration": "12",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "360\u00b0 Career Support",
      "programTag": "",
      "programHighlight": "360\u00b0 Career Support",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/db84a65e-70a0-40fd-af3a-de926bf993c9/IIITB_ED_DS_AI_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/data-science-pgd-iiitb/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Executive Diploma"
        },
        {
          "icon": "icon-calendar",
          "label": "12 Months"
        },
        {
          "icon": "icon-star",
          "label": "Complimentary Python Bootcamp"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "652faaa5dc694d6062b1f69e",
      "name": "Master of Business Administration - 90 ECTS | ISM",
      "universityName": "ISM Germany",
      "programType": "Master's Degree",
      "duration": "19",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "IELTS and Visa Support",
      "programTag": "",
      "programHighlight": "IELTS and Visa Support",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/International-School-of-Management---Germany-d70f18de1fef416d916b67f53745483d.jpg",
      "universityLogo": "https://ik.imagekit.io/upgrad1/abroad-images/university/484/logo/International_School_of_Management_logoQFSD0V.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://upgrad-abroad-files.s3.ap-south-1.amazonaws.com/pathway/100/brochure/management_ismL02YIB.pdf",
      "redirectUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mba-in-genenal-management-90-ects-imt-ism-germany/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Master's Degree"
        },
        {
          "icon": "icon-calendar",
          "label": "16 Months"
        },
        {
          "icon": "icon-star",
          "label": "Best German universities as per CHE Ranking"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "652654375e92bbc32dd1bb14",
      "name": "MBA from O.P.Jindal Global University",
      "universityName": "O.P.Jindal Global University",
      "programType": "Master's Degree",
      "duration": "12",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "Live Case Studies and Projects",
      "programTag": "",
      "programHighlight": "Live Case Studies and Projects",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/OPJGU-e8e327b2605242b8972eb2ef70bee2b8.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/OPJ.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/28e277c0-cd9f-491f-a4cb-9905abed2154/OPJ_MBA__Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/mba-opj-global-university/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Master's Degree"
        },
        {
          "icon": "icon-calendar",
          "label": "12 Months"
        },
        {
          "icon": "icon-star",
          "label": "Recognized as Institute of Eminence (MHRD)"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "65322468a01fe236d3ff1a6f",
      "name": "Executive Post Graduate Certificate in Data Science & AI",
      "universityName": "IIIT Bangalore",
      "programType": "Certification",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "Placement Assistance",
      "programTag": "",
      "programHighlight": "Placement Assistance",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/7ba024bd-add6-48f8-9cf8-51b1866f32af/IIITB_EPGC_DS_AI_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/data-science-pgc-iiitb/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "6 Months"
        },
        {
          "icon": "icon-star",
          "label": "Exclusive Job Portal"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "652e9d59dc694d6062b1f66e",
      "name": "Doctorate of Business Administration (DBA)",
      "universityName": "ESGCI, Paris",
      "programType": "Doctorate",
      "duration": "24",
      "qualification": "Completed Post Graduation",
      "uspTagline": "1:1 Thesis Supervision",
      "programTag": "",
      "programHighlight": "1:1 Thesis Supervision",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/ESGCI-3a5a4211831e4b9f9bcc032354b89641.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/ESGCI.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/c60066bd-af54-402d-9f6c-4e2add0f42ca/ESGCI_DBA_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/doctor-of-business-administration-from-esgci/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Doctorate"
        },
        {
          "icon": "icon-calendar",
          "label": "24 Months"
        },
        {
          "icon": "icon-star",
          "label": "IACBE Membership"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "67e62dd37651f020c99cffc9",
      "name": "Master of Business Administration | Touro University",
      "universityName": "Touro University",
      "programType": "Master's Degree",
      "duration": "18",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "IELTS and Visa Support",
      "programTag": "",
      "programHighlight": "IELTS and Visa Support",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Touro-University-784a0fcee1724c098672680cb4072a01.jpg",
      "universityLogo": "https://ik.imagekit.io/upgrad1/marketing-platform-assets/new-images%2Fprogram-backgrounds%2Funiversity/Touro__1743143394883.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://upgrad-abroad-files.s3.ap-south-1.amazonaws.com/pathway/301/brochure/Touro_University_MBAIVXXRQ.pdf",
      "redirectUrl": "https://www.upgrad.com/mba-touro-university/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Master's Degree"
        },
        {
          "icon": "icon-calendar",
          "label": "18 Months"
        },
        {
          "icon": "icon-star",
          "label": "Eligible to apply for up to 36 Months STEM OPT"
        }
      ],
      "category": "Popular"
    },
    {
      "id": "69cb90005c3d95312d99bebf",
      "name": "PCP in AI for Business Professionals",
      "universityName": "IIM Kozhikode",
      "programType": "Certification",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "POPULAR",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIM-K-a2a74f92ccef43d29408edcaaeab5ea0.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/Advt+Accrediation-09.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/01448551-e946-4bd0-a0cd-a00e6fb95ce3/IIMK_PCP_AI_for_Business_Professionals.pdf",
      "redirectUrl": "https://www.upgrad.com/iimk-ai-professional-certificate-programme/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "6 Months"
        }
      ],
      "category": "Popular"
    }
  ]
};

export const LEADERSHIP_SECTION: ProgramCarouselSection = {
  "id": "leadership-roles",
  "preTitle": "",
  "titlePrefix": "Step into ",
  "titleHighlight": "leadership roles",
  "isDark": false,
  "bgImage": "",
  "programs": [
    {
      "id": "68cbc0655f4966eedd85e9ab",
      "name": "Chief Technology Officer & AI Leadership Programme",
      "universityName": "IIIT-B & IIM, Udaipur",
      "programType": "Certification",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIsdwdcwe-6d389ace030c479c90095f11c4a3ba72.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/IIMUIIITBDualLogo-a584d4832cfe4bad8aadcc52d39db7bc.svg",
      "isDualLogo": true,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/9b7557f6-d672-4c61-905e-5327151f85f5/IIM_Udaipur_%26_IIIT_Bangalore_CTAIO_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/ctaio-iimu-iiit/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "6 months"
        }
      ],
      "category": "Leadership"
    },
    {
      "id": "6a7ac123bb3f6a5024660298",
      "name": "Doctor of Technology in Applied & Agentic AI",
      "universityName": "Golden Gate University",
      "programType": "Doctorate",
      "duration": "27",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "Specialised in Applied & Agentic AI",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/upgrad/uni-cards-logos/Law_Uni_IMG_Dweb/Law_Program_Dweb_GGU.webp",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/GGU.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/7f954046-7e01-4ee2-b065-a13f6e4d709f/DTEC+(1).pdf",
      "redirectUrl": "https://www.upgrad.com/doctor-of-technology-degree-in-applied-and-agentic-ai-ggu/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Doctorate"
        },
        {
          "icon": "icon-calendar",
          "label": "27 Months"
        }
      ],
      "category": "Leadership"
    },
    {
      "id": "6af6accb938687e58f08c6de",
      "name": "Senior Management Programme: Leveraging AI across Business Functions",
      "universityName": "IIM Lucknow",
      "programType": "Certification",
      "duration": "11",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "IIML Executive Alumni Status",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIM_Lucknow_Campus_Course_Card_292x132-f1fd52c2867b48d28489a2c63ed1ebde.png",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/IIM_Lucknow_Course_Card_Logo_Zoomed_605x245-1a327f3810d848739e41a911462aafb8.png",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/93c2a649-1967-45f3-bd11-bb4d4d1ab7b0/IIML_SMP_Brochure_071226.pdf",
      "redirectUrl": "https://www.upgrad.com/senior-management-programme-leveraging-ai-business-functions-iim-lucknow",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "11 Months"
        }
      ],
      "category": "Leadership"
    },
    {
      "id": "652e9d59dc694d6062b1f66f",
      "name": "DBA in Emerging Technologies with a concentration in Generative and Agentic AI",
      "universityName": "Golden Gate University",
      "programType": "Doctorate",
      "duration": "27",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "Specialisation in Generative and Agentic AI",
      "programTag": "",
      "programHighlight": "Completed Bachelors or UG Degree",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/GGU-ea37ae45e737450eaa76a54f5de39242.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/GGU.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/d1e8b2e5-137d-4d04-8708-33e1c5bfad82/GGU_DBA_on_Gen_AI_%26_Agentic_AI_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/dba-emerging-technologies-specialization-in-gen-ai-ggu/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Doctorate"
        },
        {
          "icon": "icon-calendar",
          "label": "27 Months"
        },
        {
          "icon": "icon-star",
          "label": "WES Recognized"
        }
      ],
      "category": "Leadership"
    },
    {
      "id": "66505fed8658c1a7c95fea5c",
      "name": "Executive Programme in Generative AI & Agentic AI for Leaders",
      "universityName": "IIIT Bangalore",
      "programType": "Certification",
      "duration": "5",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "India\u2019s #1 Tech University",
      "programTag": "",
      "programHighlight": "Cutting-edge GenAI skills & Strategic decision-making",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/IITB.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/18bdec4a-8838-497b-9763-af9356b826e8/IIIT_Bangalore_Executive_Program_in_Gen_AI_%26_Agentic_AI_for_Leaders_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/generative-ai-for-business-leaders-iiit-bangalore/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Dual Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "5 Months"
        },
        {
          "icon": "icon-star",
          "label": "Live session and projects"
        }
      ],
      "category": "Leadership"
    },
    {
      "id": "69cb90005c3d95312d99bebf",
      "name": "PCP in AI for Business Professionals",
      "universityName": "IIM Kozhikode",
      "programType": "Certification",
      "duration": "6",
      "qualification": "Completed Bachelors or UG Degree",
      "uspTagline": "",
      "programTag": "POPULAR",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/IIM-K-a2a74f92ccef43d29408edcaaeab5ea0.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/upgrad/new-home/svg/Advt+Accrediation-09.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/01448551-e946-4bd0-a0cd-a00e6fb95ce3/IIMK_PCP_AI_for_Business_Professionals.pdf",
      "redirectUrl": "https://www.upgrad.com/iimk-ai-professional-certificate-programme/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "6 Months"
        }
      ],
      "category": "Leadership"
    }
  ]
};

export const MICROSOFT_SECTION: ProgramCarouselSection = {
  "id": "microsoft-genai",
  "preTitle": "",
  "titlePrefix": "Master Generative AI and ",
  "titleHighlight": "get certified with Microsoft",
  "isDark": false,
  "bgImage": "",
  "programs": [
    {
      "id": "6780df7b7e39287430a471b4",
      "name": "Generative AI Foundations Certificate Program",
      "universityName": "Microsoft",
      "programType": "Certification",
      "duration": "6",
      "qualification": "In class 12th or below",
      "uspTagline": "Access to GPT 4.0 credits worth 499",
      "programTag": "BESTSELLER",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Microsoft-a7e5ca12189b4337b30bcd3e4cd004ee.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/recruiter%209-f0ebdf386cf842b0bb2927d729dc235c.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/1f9b128b-c983-43ea-ae3f-0b2dfa71ffd5/Generative_AI_Foundations_Certificate_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/the-u-and-ai-genai-certificate-program-from-microsoft/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "6 Hours"
        },
        {
          "icon": "icon-star",
          "label": "126+ Hours of Live Sessions"
        }
      ],
      "category": "Microsoft Gen AI"
    },
    {
      "id": "67d2999d974ee9492f2085b3",
      "name": "Generative AI Mastery Certificate for Data Analysis",
      "universityName": "Microsoft",
      "programType": "Certification",
      "duration": "2",
      "qualification": "In class 12th or below",
      "uspTagline": "Learn to use ChatGPT & Power BI, & more",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Generative-AI-Mastery-Certificate-for-Data-Analysis-5393fc90a8fd4d95b06c1520a27fe2be.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/recruiter%209-f0ebdf386cf842b0bb2927d729dc235c.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/5718eae0-4213-4003-b3a0-f5f94b4235b6/Microsoft_Gen_AI_Mastery_in_Data_Analysis_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/generative-ai-mastery-certificate-for-data-analysis/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "2 Months"
        },
        {
          "icon": "icon-star",
          "label": "126+ Hours of Live Sessions"
        }
      ],
      "category": "Microsoft Gen AI"
    },
    {
      "id": "67d2ac480df51df1dd992598",
      "name": "Generative AI Mastery Certificate for Software Development",
      "universityName": "Microsoft",
      "programType": "Certification",
      "duration": "2",
      "qualification": "In class 12th or below",
      "uspTagline": "Learn to use GitHub copilot, Azure & more",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Generative-AI-Mastery-Certificate-for-Software-Development-f4cfa7cfd7ee47f3b3172fb88cacafb6.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/recruiter%209-f0ebdf386cf842b0bb2927d729dc235c.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/95144ce0-200d-4e30-9e51-d935e64cfb2d/Microsoft_Gen_AI_Mastery_in_Software_Development_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/generative-ai-mastery-certificate-for-software-development/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "2 months"
        }
      ],
      "category": "Microsoft Gen AI"
    },
    {
      "id": "67d2967d974ee9492f1a6d4c",
      "name": "Generative AI Mastery Certificate for Managerial Excellence",
      "universityName": "Microsoft",
      "programType": "Certification",
      "duration": "2",
      "qualification": "In class 12th or below",
      "uspTagline": "Learn to use Claude, M365 copilot,& more",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Generative-AI-Mastery-Certificate-for-Managerial-Excellence-5d3dc79acd7542dfbf38ea609b550d36.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/recruiter%209-f0ebdf386cf842b0bb2927d729dc235c.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/df1cf8b6-5a4f-4c16-9b9b-585dde5df1ac/Microsoft_Gen_AI_Mastery_in_Managerial_Excellence_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/generative-ai-mastery-certificate-for-managerial-excellence/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "2 months"
        }
      ],
      "category": "Microsoft Gen AI"
    },
    {
      "id": "67d29681974ee9492f1a7781",
      "name": "Generative AI Mastery Certificate for Content Creation",
      "universityName": "Microsoft",
      "programType": "Certification",
      "duration": "2",
      "qualification": "In class 12th or below",
      "uspTagline": "Learn to use ChatGPT, DALL\u00b7E,& more",
      "programTag": "",
      "programHighlight": "",
      "backgroundImageUrl": "https://d2o2utebsixu4k.cloudfront.net/Generative-AI-Mastery-Certificate-for-Content-Creation-939cea67e23f44528ea0127c28e50151.jpg",
      "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/recruiter%209-f0ebdf386cf842b0bb2927d729dc235c.svg",
      "isDualLogo": false,
      "primaryCtaText": "View Program",
      "secondaryCtaText": "Syllabus",
      "syllabusLink": "https://cdn.upgrad.com/UpGrad/temp/cb97c8ea-4d2d-4dd6-998f-d988606704db/Microsoft_Gen_AI_Mastery_in_Content_Creation_Program_Brochure.pdf",
      "redirectUrl": "https://www.upgrad.com/generative-ai-mastery-certificate-for-content-creation/",
      "pointers": [
        {
          "icon": "icon-degree",
          "label": "Certification"
        },
        {
          "icon": "icon-calendar",
          "label": "2 Months"
        },
        {
          "icon": "icon-star",
          "label": "Masterclasses by Microsoft experts"
        }
      ],
      "category": "Microsoft Gen AI"
    }
  ]
};

export const ALL_PROGRAM_SECTIONS: ProgramCarouselSection[] = [
  TRENDING_SECTION,
  POPULAR_SECTION,
  LEADERSHIP_SECTION,
  MICROSOFT_SECTION,
];

export const STUDY_ABROAD_COUNTRIES: StudyAbroadCountry[] = [
  {
    "name": "United States",
    "image": "https://d2o2utebsixu4k.cloudfront.net/USA-desktop-8be671895f494b98b91e18da9f6c6f34.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/usa_mobile-db99d73579d342ba866dc7287f143f13.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 513 342'><path fill='white' d='M0 0h513v342H0z'/><g fill='#D80027'><path d='M0 0h513v38H0zM0 76h513v38H0zM0 152h513v38H0zM0 228h513v38H0zM0 304h513v38H0z'/></g><path fill='#2E52B2' d='M0 0h256.5v190H0z'/><g fill='white'><path d='M47.8 141.9l-4-12.8-4.3 12.8H26.3l10.7 7.7-4 12.8 10.8-7.9 10.7 7.9-4.2-12.8 10.9-7.7zM104.2 141.9l-4.1-12.8-4.2 12.8H82.7l10.7 7.7-4.1 12.8 10.8-7.9 10.7 7.9-4-12.8 10.8-7.7zM160.6 141.9l-4.2-12.8-4 12.8h-13.5l10.9 7.7-4.2 12.8 10.8-7.9 10.9 7.9-4.2-12.8 10.8-7.7zM216.9 141.9l-4.1-12.8-4.2 12.8h-13.2l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4.2-12.8 10.9-7.7zM100.1 78.3l-4.2 12.8H82.7L93.4 99l-4.1 12.6 10.8-7.8 10.7 7.8-4-12.6 10.8-7.9h-13.4zM43.8 78.3l-4.3 12.8H26.3L37 99l-4 12.6 10.8-7.8 10.7 7.8L50.3 99l10.9-7.9H47.8zM156.4 78.3l-4 12.8h-13.5l10.9 7.9-4.2 12.6 10.8-7.8 10.9 7.8-4.2-12.6 10.8-7.9h-13.3zM212.8 78.3l-4.2 12.8h-13.2l10.7 7.9-4 12.6 10.7-7.8 10.8 7.8-4.2-12.6 10.9-7.9h-13.4zM43.8 27.7l-4.3 12.6H26.3L37 48.2l-4 12.7L43.8 53l10.7 7.9-4.2-12.7 10.9-7.9H47.8zM100.1 27.7l-4.2 12.6H82.7l10.7 7.9-4.1 12.7 10.8-7.9 10.7 7.9-4-12.7 10.8-7.9h-13.4zM156.4 27.7l-4 12.6h-13.5l10.9 7.9-4.2 12.7 10.8-7.9 10.9 7.9-4.2-12.7 10.8-7.9h-13.3zM212.8 27.7l-4.2 12.6h-13.2l10.7 7.9-4 12.7 10.7-7.9 10.8 7.9-4.2-12.7 10.9-7.9h-13.4z'/></g></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "1-3 Years",
        "subHeading": "Post-Study Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "3",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MPS in Applied AI",
        "universityName": "Northeastern University",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NEUpage-88f2cd3317f641d8b5f2e89f9b977e63.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Northeaster%20University-dcfac94210654977bac7c6faec76a076.svg",
        "programType": "Degree",
        "programDuration": "23 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mps-applied-machine-intelligence-iiitb-nu-usa/",
        "pillsDescription": "#1 for Co-op (USNWR 2025)"
      },
      {
        "programName": "BS in Applied AI",
        "universityName": "Northeastern University",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NEUpage-88f2cd3317f641d8b5f2e89f9b977e63.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Northeaster%20University-dcfac94210654977bac7c6faec76a076.svg",
        "programType": "Degree",
        "programDuration": "48 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/bs-in-applied-ai-clark-university-nu-usa/",
        "pillsDescription": "#46 in USA (USNWR 2026)"
      }
    ]
  },
  {
    "name": "Germany",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Germany_Desktop-57344ec98d5643ee8df69dd4889079bd.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/germany_mobile-7e88abf5c80946de8ac389ac4c04fdad.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 85.333 512 341.333'><path fill='#D80027' d='M0 85.331h512v341.337H0z'/><path d='M0 85.331h512v113.775H0z'/><path fill='#FFDA44' d='M0 312.882h512v113.775H0z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "1.5 Years",
        "subHeading": "Job Seeker Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "2",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MBA General Management",
        "universityName": "Munich Business School",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/hero%20image-6b83f5fa969742129ecb9fe4ff5b8085.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/MBS-ad56f2bae74c4961af7afc1bde0b67d2.jpg",
        "programType": "Degree",
        "programDuration": "12 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mba-in-general-management-iimu-mbs-germany/",
        "pillsDescription": "#2 in Germany QS MBA (ROI)"
      },
      {
        "programName": "Master of Business Administration",
        "universityName": "SRH University of Applied Sciences",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/ISM_Building_September2024%20(1)%20(1)-f568ac8ec45a42c2a39f2c452f63e872.jpg",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20SRH%20University%20of%20Applied%20Sciences-1c8443a8e19c4cbfafddc36c39b298f3.svg",
        "programType": "Degree",
        "programDuration": "18 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mba-iimu-srh-university-germany/",
        "pillsDescription": "18 Months Post Study Visa"
      }
    ]
  },
  {
    "name": "France",
    "image": "https://d2o2utebsixu4k.cloudfront.net/France_Desktop-5fde52b57d6a4f1096c37341653d2077.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/france_mobile-cee43cc31b91418094ac712dd2951395.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 85.333 512 341.333'><path fill='white' d='M0 85.331h512v341.337H0z'/><path fill='#0052B4' d='M0 85.331h170.663v341.337H0z'/><path fill='#D80027' d='M341.337 85.331H512v341.337H341.337z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "2-5 Years",
        "subHeading": "Post-Study Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "2",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MSc in Luxury and Fashion Management",
        "universityName": "Paris School of Business",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/HeroimagePSB%20(1)-17344e1a88584309b9b0e1415246c675.jpg",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Paris%20School%20Of%20Business-2d4cc3044a754b6f8dd9ec9207983a3a.svg",
        "programType": "Degree",
        "programDuration": "20 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/msc-in-luxury-fashion-management-paris-school-of-business-france/",
        "pillsDescription": "AACSB, EFMD & AMBA Accredited"
      },
      {
        "programName": "MSc Supply Chain Management at PSB France",
        "universityName": "Paris School of Business",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/HeroimagePSB%20(1)-17344e1a88584309b9b0e1415246c675.jpg",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/Paris%20School%20Of%20Business-2d4cc3044a754b6f8dd9ec9207983a3a.svg",
        "programType": "Degree",
        "programDuration": "20 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/msc-in-supply-chain-management-psb-france/",
        "pillsDescription": "#43 by Subject (FT 2025)"
      }
    ]
  },
  {
    "name": "United Kingdom",
    "image": "https://d2o2utebsixu4k.cloudfront.net/UK_Desktop-d7438910077c4d09b2164c8fd47edd45.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/uk_mobile-7a19515008824721aaa8eb4a0f2a70e0.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 85.333 512 341.333'><path fill='white' d='M0 85.333h512V426.67H0z'/><path fill='#D80027' d='M288 85.33h-64v138.666H0v64h224v138.666h64V287.996h224v-64H288z'/><g fill='#0052B4'><path d='M393.785 315.358L512 381.034v-65.676zM311.652 315.358L512 426.662v-31.474l-143.693-79.83zM458.634 426.662l-146.982-81.664v81.664z'/></g><path fill='white' d='M311.652 315.358L512 426.662v-31.474l-143.693-79.83z'/><path fill='#D80027' d='M311.652 315.358L512 426.662v-31.474l-143.693-79.83z'/><g fill='#0052B4'><path d='M90.341 315.356L0 365.546v-50.19zM200.348 329.51v97.151H25.491z'/></g><path fill='#D80027' d='M143.693 315.358L0 395.188v31.474l200.348-111.304z'/><g fill='#0052B4'><path d='M118.215 196.634L0 130.958v65.676zM200.348 196.634L0 85.33v31.474l143.693 79.83zM53.366 85.33l146.982 81.664V85.33z'/></g><path fill='white' d='M200.348 196.634L0 85.33v31.474l143.693 79.83z'/><path fill='#D80027' d='M200.348 196.634L0 85.33v31.474l143.693 79.83z'/><g fill='#0052B4'><path d='M421.659 196.636L512 146.446v50.19zM311.652 182.482V85.331h174.857z'/></g><path fill='#D80027' d='M368.307 196.634L512 116.804V85.33L311.652 196.634z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "2 Years",
        "subHeading": "PSW Visa (Up to)"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "4",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MSc Applied Artificial Intelligence",
        "universityName": "Northeastern University, London",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NU-London-02038baa3b6d410fadda01c767251bc7.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/NEU%20london-%20sqaure-fe44005f56294c47988c6af2163fe68f.svg",
        "programType": "Degree",
        "programDuration": "20 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/msc-in-applied-artificial-intelligence-iitb-nu-uk/",
        "pillsDescription": "#1 for Co-op (USNWR 2025)"
      },
      {
        "programName": "BSc Computer Science & Business (Hons)",
        "universityName": "Northeastern University, London",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NU-London-02038baa3b6d410fadda01c767251bc7.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/NEU%20london-%20sqaure-fe44005f56294c47988c6af2163fe68f.svg",
        "programType": "Degree",
        "programDuration": "36 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/bsc-computer-science-and-business-hons-ggu-nu-uk/",
        "pillsDescription": "AACSB & NECHE Accredited"
      }
    ]
  },
  {
    "name": "Finland",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Finland-desktop-9a11c67d602b467db4a766d23697a0e5.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/finland_mobile-270a8e72502e409eb584cc436a8899fb.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 341.3'><path fill='white' d='M0 0h512v341.3H0z'/><path fill='#2E52B2' d='M512 129.3V212H203.7v129.3H121V212H0v-82.7h121V0h82.7v129.3z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "2 Years",
        "subHeading": "PSW Visa (Up to)"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "2",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MBA IBM at SeAMK",
        "universityName": "Sein\u00e4joki University of Applied Sciences (SeAMK)",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/SeAMK-hero%20image%20copy-c724efbed4d14636ab3a58b2e65dbaa7.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Seinajoki%20University%20of%20Applied%20Sciences-e092bcf28dfc4c7faf16d1a41e402452.svg",
        "programType": "Degree",
        "programDuration": "22 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mba-international-business-management-ggu-seamk-finland/",
        "pillsDescription": "Ranked #1 (UAS by AVOP)"
      },
      {
        "programName": "International BBA at Haaga-Helia",
        "universityName": "Haaga-Helia University of Applied Sciences",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/Haaga_Helia_Final_Banner-7404dbbaf811455297e287b745fbe61e.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Haaga-c1c949d27f024847862d62aa9ab52f6d.svg",
        "programType": "Degree",
        "programDuration": "42 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/international-bba-ggu-hhu-finland/",
        "pillsDescription": "#18 of 36 In Finland (EduRank 2025)"
      }
    ]
  },
  {
    "name": "Canada",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Canada-desktop-ea181018bf15479985184ef0367b539c.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/Canada-mobile-cc18029fc8a547d48e183d294ab7fc01.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 341.3'><path fill='white' d='M0 0h512v341.3H0z'/><g fill='#D80027'><path d='M0 0h142v341.3H0zM370 0h142v341.3H370zM306.5 206l50.4-25.2-25.2-12.6V143l-50.4 25.2 25.2-50.4h-25.2L256.1 80l-25.2 37.8h-25.2l25.2 50.4-50.4-25.2v25.2l-25.2 12.6 50.4 25.2-12.6 25.2h50.4V269h25.2v-37.8h50.4z'/></g></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "3 Years",
        "subHeading": "Post-Study Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "4",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MS in Project Management at NU",
        "universityName": "Northeastern University, Canada",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NEU-Canada-hero%20image-de359dffade74609899620a4b6308841.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Northeaster%20University-74636ef257f74391aa45aad40a514f50.svg",
        "programType": "Degree",
        "programDuration": "23 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/ms-project-management-iiitb-neu-ca/",
        "pillsDescription": "#1 for Co-op (USNWR 2025 Ranking)"
      },
      {
        "programName": "MPS in Analytics",
        "universityName": "Northeastern University, Canada",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/NEU-Canada-hero%20image-de359dffade74609899620a4b6308841.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Northeaster%20University-74636ef257f74391aa45aad40a514f50.svg",
        "programType": "Degree",
        "programDuration": "23 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/mps-analytics-iiitb-nu-canada/",
        "pillsDescription": "AACSB & NECHE Accredited"
      }
    ]
  },
  {
    "name": "UAE",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Dubai-desktop-14d67d87114c4b14ad9593d38d768598.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/dubai_mobile-29f82a470ae24e5b98a3c8c7370d24bf.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 513 342'><path fill='white' d='M0 0h513v342H0z'/><path fill='#6DA544' d='M0 0h513v114H0z'/><path d='M0 228h513v114H0z'/><path fill='#dd0d12' d='M0 0h171v342H0z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "1-3 Years",
        "subHeading": "Job Seeker Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "3",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MSc in Future Foresight & Planning",
        "universityName": "Rochester Institute of Technology, Dubai",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/RIT%20dubai-hero%20image%20copy-c3ee48da50154e70bac5f97890715718.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Rochester%20Institute%20of%20Technology%20of%20Dubai-d6508db1d2f94e3cb8bd875ede05d013.svg",
        "programType": "Degree",
        "programDuration": "20 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/ms-professional-studies-future-foresight-iiitb-rit-dubai/",
        "pillsDescription": "#6 for Co-op (USNWR 2025 Ranking)"
      },
      {
        "programName": "Master's in Data Analytics at RIT",
        "universityName": "Rochester Institute of Technology, Dubai",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/RIT%20dubai-hero%20image%20copy-c3ee48da50154e70bac5f97890715718.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Rochester%20Institute%20of%20Technology%20of%20Dubai-d6508db1d2f94e3cb8bd875ede05d013.svg",
        "programType": "Degree",
        "programDuration": "20 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/master-of-science-professional-studies-data-analytics-iiitb-rit-dubai/",
        "pillsDescription": "#34 in Analytics (USNWR 2025 Ranking)"
      }
    ]
  },
  {
    "name": "Ireland",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Ireland-desktop-6696ac0be3ff47f29f5c76920d3d8be1.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/ireland_mobile-20c39838a2fa4682a930a55239ac5b68.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 85.333 512 341.333'><path fill='white' d='M0 85.331h512v341.326H0z'/><path fill='#6DA544' d='M0 85.331h170.663v341.337H0z'/><path fill='#FF9811' d='M341.337 85.331H512v341.337H341.337z'/></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "2 Years",
        "subHeading": "Post-Study Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "2",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "MSc Business Analytics, UCC",
        "universityName": "University College Cork",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/UCC%20hero-df289e7a1d4b4168a47257360dd84d64.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20UCC-2402434d405f419fb75e9a5c0fd7877a.svg",
        "programType": "Degree",
        "programDuration": "18 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/msc-business-analytics-iimu-ucc-ireland/",
        "pillsDescription": "#1 in Ireland (QS Europe Research)"
      },
      {
        "programName": "MSc Management & Marketing, UCC",
        "universityName": "University College Cork",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/UCC%20hero-df289e7a1d4b4168a47257360dd84d64.webp",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20UCC-2402434d405f419fb75e9a5c0fd7877a.svg",
        "programType": "Degree",
        "programDuration": "18 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/msc-management-and-marketing-iimu-ucc-ireland/",
        "pillsDescription": "AACSB, AMBA, EQUIS Accredited"
      }
    ]
  },
  {
    "name": "Australia",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Australia-Desktop-96ceda03bd9646c09b279f5a709abfc2.webp",
    "imageMobile": "https://d2o2utebsixu4k.cloudfront.net/australia_mobile-96d4c7efd9dc4fc19de5cafb78e7cb44.webp",
    "flagSvg": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 513 342'><path fill='#0052B4' d='M0 0h513v342H0z'/><g fill='white'><path d='M222.2 170.7c.3-.3.5-.6.8-.9-.2.3-.5.6-.8.9zM188 212.6l11 22.9 24.7-5.7-11 22.8 19.9 15.8-24.8 5.6.1 25.4-19.9-15.9-19.8 15.9.1-25.4-24.8-5.6 19.9-15.8-11.1-22.8 24.8 5.7zM385.9 241.1l5.2 10.9 11.8-2.7-5.3 10.9 9.5 7.5-11.8 2.6v12.2l-9.4-7.6-9.5 7.6.1-12.2-11.8-2.6 9.5-7.5-5.3-10.9 11.8 2.7zM337.3 125.1l5.2 10.9 11.8-2.7-5.3 10.9 9.5 7.5-11.8 2.7v12.1l-9.4-7.6-9.5 7.6.1-12.1-11.9-2.7 9.5-7.5-5.3-10.9L332 136zM385.9 58.9l5.2 10.9 11.8-2.7-5.3 10.9 9.5 7.5-11.8 2.7v12.1l-9.4-7.6-9.5 7.6.1-12.1-11.8-2.7 9.5-7.5-5.3-10.9 11.8 2.7zM428.4 108.6l5.2 10.9 11.8-2.7-5.3 10.9 9.5 7.5-11.8 2.6V150l-9.4-7.6-9.5 7.6v-12.2l-11.8-2.6 9.5-7.5-5.3-10.9 11.8 2.7zM398 166.5l4.1 12.7h13.3l-10.8 7.8 4.2 12.7-10.8-7.9-10.8 7.9 4.1-12.7-10.7-7.8h13.3z'/><path d='M254.8 0v30.6l-45.1 25.1h45.1V115h-59.1l59.1 32.8v22.9h-26.7l-73.5-40.9v40.9H99v-48.6l-87.4 48.6H-1.2v-30.6L44 115H-1.2V55.7h59.1L-1.2 22.8V0h26.7L99 40.8V0h55.6v48.6L242.1 0z'/></g><path fill='#D80027' d='M142.8 0h-32v69.3h-112v32h112v69.4h32v-69.4h112v-32h-112z'/><path fill='#0052B4' d='M154.6 115l100.2 55.7v-15.8L183 115z'/><path fill='white' d='M154.6 115l100.2 55.7v-15.8L183 115z'/><g fill='#D80027'><path d='M154.6 115l100.2 55.7v-15.8L183 115zM70.7 115l-71.9 39.9v15.8L99 115z'/></g><path fill='#0052B4' d='M99 55.7L-1.2 0v15.7l71.9 40z'/><path fill='white' d='M99 55.7L-1.2 0v15.7l71.9 40z'/><g fill='#D80027'><path d='M99 55.7L-1.2 0v15.7l71.9 40zM183 55.7l71.8-40V0L154.6 55.7z'/></g></svg>",
    "usps": [
      {
        "heading": "98%",
        "subHeading": "Admit Rate"
      },
      {
        "heading": "2-4 Years",
        "subHeading": "Post-Study Visa"
      },
      {
        "heading": "Available",
        "subHeading": "Scholarships"
      },
      {
        "heading": "2",
        "subHeading": "Available Intakes"
      }
    ],
    "programs": [
      {
        "programName": "Bachelor of IT at Macquarie",
        "universityName": "Macquarie University",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/Library%20exterior_Paul%20Wright%20(1)-f1575251794f427582d0bd3dfa430dfe.jpg",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Macquarie%20University-04114037b7014a3ea54ee19682c0ee1c.svg",
        "programType": "Degree",
        "programDuration": "36 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/bachelor-of-it-ggu-macquarie-university-australia/",
        "pillsDescription": "AACSB & AMBA Accredited"
      },
      {
        "programName": "Bachelor of Business Analytics",
        "universityName": "Macquarie University",
        "backgroundImage": "https://d2o2utebsixu4k.cloudfront.net/Library%20exterior_Paul%20Wright%20(1)-f1575251794f427582d0bd3dfa430dfe.jpg",
        "universityLogo": "https://d2o2utebsixu4k.cloudfront.net/1%20Macquarie%20University-04114037b7014a3ea54ee19682c0ee1c.svg",
        "programType": "Degree",
        "programDuration": "36 Months",
        "programUrl": "https://www.upgrad.com/study-abroad/ua-accelerator-programs/bachelor-of-ba-ggu-macquarie-university-australia/",
        "pillsDescription": "SAT Waiver"
      }
    ]
  }
];

export const YLP_BANNER = {
  "title": "Go from young professional to young leader",
  "subtitle": "Build a strong management foundation with IIM Bangalore",
  "ctaText": "Explore YLP Programme",
  "bgImage": "https://d14b9ctw0m6fid.cloudfront.net/ai-bg-cfd5c80d7fe84c7985b69f4c42485d9a.png",
  "image": "https://d2o2utebsixu4k.cloudfront.net/banner-ca2954d955c246419629fcfb02f941c5.jpg"
};

export const MASTERCLASSES: MasterclassItem[] = [
  {
    "id": "mc-study-abroad-2027",
    "title": "Your Study Abroad Roadmap for 2027!",
    "day": "Monday",
    "date": "Jan 4",
    "time": "07:30 PM",
    "speaker": "Shekhar Vijayan",
    "speakerRole": "Senior Career Coach",
    "image": "https://d2o2utebsixu4k.cloudfront.net/4%20Jan%202027jpg-400x200-23375cd3c118495c9a2b1eb2fe105456.jpeg",
    "category": "Study Abroad",
    "seatsLeft": 42
  },
  {
    "id": "mc-agentic-ai",
    "title": "Building Production-Ready Agentic AI Workflows",
    "day": "Wednesday",
    "date": "Jan 6",
    "time": "08:00 PM",
    "speaker": "Prasad Kantamneni",
    "speakerRole": "Product & AI Leader",
    "image": "https://d2o2utebsixu4k.cloudfront.net/IIIT-B-cdecbbd89d4c4b14af54596970506adf.jpg",
    "category": "Gen AI",
    "seatsLeft": 18
  },
  {
    "id": "mc-mba-leadership",
    "title": "Transitioning from Manager to Strategic Leader",
    "day": "Saturday",
    "date": "Jan 9",
    "time": "11:00 AM",
    "speaker": "Dr. Kamini Gupta",
    "speakerRole": "Senior Lecturer, Strategy",
    "image": "https://d2o2utebsixu4k.cloudfront.net/IIM_Lucknow_Campus_Course_Card_292x132-f1fd52c2867b48d28489a2c63ed1ebde.png",
    "category": "Leadership",
    "seatsLeft": 31
  }
];

export const VERTICALS: VerticalItem[] = [
  {
    "id": "68f9d9378c5457ecd8049a67",
    "name": "Generative AI & Agentic AI Courses",
    "shortName": "Gen AI & Agentic AI",
    "programCount": 2,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Generative%20ai%20%26%20agentic%20ai-719778f74893425eb096c38ff64f5225.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/Generative%20ai%20%26%20agentic%20ai-719778f74893425eb096c38ff64f5225.svg",
    "url": "https://www.upgrad.com/gen-ai-and-agentic-ai-programs/",
    "accentColor": "#fff1f2",
    "targetSection": "trending-ai"
  },
  {
    "id": "652390d2c9e755f7ede430a6",
    "name": "Artificial Intelligence Courses",
    "shortName": "Artificial Intelligence",
    "programCount": 16,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Artificial%20intelligence%20courses-b978d373fa77497299c1c646d96f8cce.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/AI%20active-e072d580a80e490baa737e691d937e03.svg",
    "url": "https://www.upgrad.com/artificial-intelligence-course/",
    "accentColor": "#fef2f2",
    "targetSection": "trending-ai"
  },
  {
    "id": "6523d4e9c9e755f7ede4897f",
    "name": "Doctorate Courses",
    "shortName": "Doctorate",
    "programCount": 13,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Doctorate%20Courses-3635fc7a5957460dbc872bef284204c0.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/doctorate%20active-9b832f9607f74859bd5d534a7219b6b7.svg",
    "url": "https://www.upgrad.com/doctor-of-business-administration-dba-courses/",
    "accentColor": "#f5f3ff",
    "targetSection": "leadership-roles"
  },
  {
    "id": "6524ee56c9e755f7ede4cd32",
    "name": "Study Abroad",
    "shortName": "Study Abroad",
    "programCount": 102,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/SA-183e340d27e14bf1af2e12b1923e2971.webp",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/SA-183e340d27e14bf1af2e12b1923e2971.webp",
    "url": "https://www.upgrad.com/study-abroad/",
    "accentColor": "#eff6ff",
    "targetSection": "study-abroad"
  },
  {
    "id": "650d41a60a971ccafc164084",
    "name": "Data Science Courses",
    "shortName": "Data Science",
    "programCount": 101,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Data%20Science%20Courses-846140c649f84bf1ba40c58bf9bcc2d2.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/data%20science%20active-7e21ff48576d4b758c654ca9cb411246.svg",
    "url": "https://www.upgrad.com/data-science-course/",
    "accentColor": "#ecfeff",
    "targetSection": "popular-programs"
  },
  {
    "id": "65113e7b6b1d5c54ede5357b",
    "name": "MBA Courses",
    "shortName": "MBA",
    "programCount": 10,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/MBA%20Courses-582cd603a77945a795227226cd26f1b3.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/MBA%20active-4d04afdde8744d7eb9d4641f9842e976.svg",
    "url": "https://www.upgrad.com/mba-course/",
    "accentColor": "#fff7ed",
    "targetSection": "popular-programs"
  },
  {
    "id": "69240928503f69fe2afeba76",
    "name": "Machine Learning Courses",
    "shortName": "Machine Learning",
    "programCount": 1,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/ML-e94bf10bd78f424f8f8fca587ceb3444.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/ML-e94bf10bd78f424f8f8fca587ceb3444.svg",
    "url": "https://www.upgrad.com/machine-learning-courses/",
    "accentColor": "#fdf2f8",
    "targetSection": "popular-programs"
  },
  {
    "id": "6523c4325e92bbc32dd0cd71",
    "name": "Marketing Courses",
    "shortName": "Marketing",
    "programCount": 33,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Marketing%20Courses-1f161fae92034dfcadd685d61214b977.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/Marketing%20active-21095eb0e29041b89cb56560e630dcb7.svg",
    "url": "https://www.upgrad.com/digital-marketing-courses/",
    "accentColor": "#fefce8",
    "targetSection": "popular-programs"
  },
  {
    "id": "6523ba2e5e92bbc32dd0b984",
    "name": "Software & Tech Courses",
    "shortName": "Software & Tech",
    "programCount": 63,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Image%20%283%29-4efc6c68ffe14e2b8c6cf3cd2b64d4ac.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/technology%20active-815da17e9a3c4e5090c95dd6aa558442.svg",
    "url": "https://www.upgrad.com/software-engineering-course/",
    "accentColor": "#f0f9ff",
    "targetSection": "trending-ai"
  },
  {
    "id": "6523c939c9e755f7ede47ed5",
    "name": "Management Courses",
    "shortName": "Management",
    "programCount": 14,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Management%20Courses-bf705e07e8774787a52b5eed3020af26.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/management%20active-392918b9526b444fbcf8da5260f9093d.svg",
    "url": "https://www.upgrad.com/management-program/",
    "accentColor": "#f0fdf4",
    "targetSection": "leadership-roles"
  },
  {
    "id": "6927fb69d930ec45026b89d2",
    "name": "Project Management Certifications",
    "shortName": "Project Management",
    "programCount": 17,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Project%20Management%20Certification-8757ed91a553406fbb9ef689c1bed681.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/Project%20Management%20Certification-8757ed91a553406fbb9ef689c1bed681.svg",
    "url": "https://www.upgrad.com/certification/project-management-certifications/",
    "accentColor": "#f8fafc",
    "targetSection": "popular-programs"
  },
  {
    "id": "68907c92d4c0a2b98050f78b",
    "name": "Education Courses",
    "shortName": "Education",
    "programCount": 8,
    "icon": "https://d2o2utebsixu4k.cloudfront.net/Education%20Courses-7c74f0c06e7e4a8c9bff050129296b26.svg",
    "hoverIcon": "https://d2o2utebsixu4k.cloudfront.net/Education%20red-7aa308c6a2424388a20d89fbeb0372c2.svg",
    "url": "https://www.upgrad.com/education-courses/",
    "accentColor": "#fdf4ff",
    "targetSection": "popular-programs"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    "name": "Anish Sharma",
    "designation": "People\u2019s Analytics Consultant @Momentum Group",
    "description": "As a commerce student, FLEXZO's course gave me the data science skills I needed.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707479930%20%284%29-86e0cc6786694a41b49893cab357be15.webp",
    "videoSrc": "https://www.youtube.com/watch?v=lYM69SzI6Io",
    "videoText": "Watch my story"
  },
  {
    "name": "Tuhin Chakraborty",
    "designation": "Solutions Consultant @Sabre Corporation",
    "description": "Thanks to FLEXZO, I earned certifications and got a role in product management.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480283-2474a07a85994d709447c693217ce93c.webp",
    "videoSrc": "https://www.youtube.com/watch?v=h1Na5Gl2b1g",
    "videoText": "Watch my story"
  },
  {
    "name": "Voruganti Aravind",
    "designation": "Vice President - Block Chain",
    "description": "FLEXZO's MBA program changed my career as an engineer leading to major growth.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480282-6047b25d652d411da57087c79866d6ee.webp",
    "videoSrc": "https://www.youtube.com/watch?v=PjmH3aVeDGg",
    "videoText": "Watch my story"
  },
  {
    "name": "Meenu Gupta",
    "designation": "AI Lead",
    "description": "FLEXZO transformed my learning with 24/7 support and great mentorship.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480279-973f7d81a7d848b482fa8029e26527ad.webp",
    "videoSrc": "https://www.youtube.com/watch?v=AivdA0Nq2Ss",
    "videoText": "Watch my story"
  },
  {
    "name": "Ankur Sharma",
    "designation": "Product Specialist @QRyde",
    "description": "I felt lost after losing my job, but FLEXZO helped me achieve my dream CTC.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480281-fce3ecb013814f72a632caa7ad7dd868.webp",
    "videoSrc": "https://www.youtube.com/watch?v=DTX0KLHpRFc",
    "videoText": "Watch my story"
  },
  {
    "name": "Arun M",
    "designation": "Performance Analyst",
    "description": "FLEXZO's digital marketing course helped me get a job quickly as a new graduate.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480277%20%283%29-0f62456737374d85bab6ef6aede6c672.webp",
    "videoSrc": "https://www.youtube.com/watch?v=U4AuubP6ed8",
    "videoText": "Watch my story"
  },
  {
    "name": "Srikant Sahoo",
    "designation": "Data Scientist @Walmart",
    "description": "With FLEXZO, I'm exploring tech advancements and thriving in data centers.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Frame%201707480280-720209df268349df9fee9dfe26dfa308.webp",
    "videoSrc": "https://www.youtube.com/watch?v=IA5UMxGddk0",
    "videoText": "Watch my story"
  },
  {
    "name": "Utkarsh Kumra",
    "designation": "MBA @ IU Germany",
    "description": "Germany was a dream and I am very excited to gain first-hand experience of it.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Utkarsh%20%281%29-b5536f347c7244bab48a0ac1065158ba.webp",
    "videoSrc": "https://www.youtube.com/watch?v=dSTV1SXChlM",
    "videoText": "Watch my story"
  },
  {
    "name": "Kirti Rao",
    "designation": "MBA Finance@ IU Germany",
    "description": "FLEXZO not only brought me to Germany but also helped me advance my career.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/Kirti_rao%20%281%29-142491102aab4a1da04ed6b927cb7aba.webp",
    "videoSrc": "https://youtu.be/ydDo0L3WSK0",
    "videoText": "Watch my story"
  },
  {
    "name": "Akash Raj",
    "designation": "MSc in Management@ University of Birmingham, UK",
    "description": "Thanks FLEXZO for sending me to a Russell Group University, and believing in me!",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/akash%20%281%29-b044df05289a4b74a8888001545f2583.webp",
    "videoSrc": "https://www.youtube.com/watch?v=1xWZ-E9Hadw",
    "videoText": "Watch my story"
  },
  {
    "name": "Abhinav Damle",
    "designation": "Masters in Data Analytics@ Dundalk Institute of Technology, Ireland",
    "description": "FLEXZO helped me with my postgraduation and I had a smooth path from there on.",
    "thumbnail": "https://d2o2utebsixu4k.cloudfront.net/abhinav%20%281%29-46e23e50baaa4c1393c2856c301793dc.webp",
    "videoSrc": "https://www.youtube.com/watch?v=ylEU3Pu6kiU",
    "videoText": "Watch my story"
  }
];

export const INSTRUCTORS: InstructorItem[] = [
  {
    "name": "Pramath Raj Sinha",
    "role": "Founder & Trustee",
    "bio": "Former McKinsey Partner, Co-Founder & Trustee of Ashoka University, and PhD holder in Mechanical Engineering from the University of Pennsylvania with vast experience in leadership and education.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Dr-Pramath-Sinha-723db8a73dc84226a97d26f4e72d83d2.webp",
    "companyName": "Ashoka",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/kisspng-ashoka-university-yale-university-student-alumnus-5b20af1f66bc883834181815288686394208-585de06b48564d1ea890aed327451e7b.webp",
    "profileLink": "https://www.linkedin.com/in/pramathsinha/",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  },
  {
    "name": "Prasad Kantamneni",
    "role": "Founding Partner",
    "bio": "Prasad Kantamneni, Founding Partner at UXReactor, is a designer and educator with expertise in UX, business insights, and usability. He leads innovation and training while mentoring world-class UX designers.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Prasad-dfcf1aa3448e4b58b07acb263a9cd68c.webp",
    "companyName": "uXreactor",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/resized_New_UXReactor_logo_for_light_background-29bf40c2a1744ab2bc6d15e12e1ee324.webp",
    "profileLink": "https://www.linkedin.com/in/kprasad/",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  },
  {
    "name": "Siddharth Deshmukh",
    "role": "Professor, MICA",
    "bio": "Siddharth Deshmukh is an educator, consultant, and content creator with 25+ years of experience in digital transformation, storytelling, and strategy. He mentors professionals and teaches at global institutions",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Siddharth%20Deshmukh%20%281%29-318b9c27172c4f5885d58b1d40472eae.webp",
    "companyName": "Mica",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/Logo_Mica-Dweb-8c1cc637ac1a42d4bccd822f5ed19984.svg",
    "profileLink": "https://www.linkedin.com/in/thetravellingprofessor/",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  },
  {
    "name": "Dr. Debabrata Das",
    "role": "Director at IIIT Bangalore",
    "bio": "Dr. Debabrata Das, Director of IIIT Bangalore, is a distinguished researcher in IoT, wireless networks, and advanced communication systems. With 210+ publications, 9 best paper awards, and 7 patents, he is a Fellow of IETE, IEEE SM, and NASI member.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Debabrata-Das-c9ba5e255c9643c3adf94b5bd72dd7d0.webp",
    "companyName": "IIITB",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/iiitb_logo_240X80__1647512397721%20%281%29-c96f48a843864cb5a981ba8dacdaef82.png",
    "profileLink": "https://www.iiitb.ac.in/faculty/debabrata-das",
    "socialLinkType": "Universities",
    "socialLinkLabel": "IIITB Profile"
  },
  {
    "name": "Dr. Kamini Gupta",
    "role": "Lecturer",
    "bio": "PhD in Strategy & Entrepreneurship from London Business School, MBA from IIM Lucknow, with expertise in social inequality, Indian economy, and organizational ambidexterity.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Kalini-3fa5a84974eb48889c8b7bce0589aa94.webp",
    "companyName": "King college",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/King%20college%20london-9baedd39bc5a4090b20a08c176800548.webp",
    "profileLink": "https://www.linkedin.com/in/kamini-gupta-6896865?originalSubdomain=uk",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  },
  {
    "name": "Bob Baxley",
    "role": "Advisor, Ex SVP",
    "bio": "Bob Baxley, a seasoned design leader with over three decades in Silicon Valley, has held key roles at Apple, Pinterest, and Yahoo!. He excels in UX design, mentoring, and advising companies to scale world-class design teams.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Bob-223f8519402742fabfd3ed81ac18f2b0.webp",
    "companyName": "Thoughtspot",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/thoughtspot-vector-logo-2022-small-10074ea0b1ee49c681bbaf0bd1bc9a0c.webp",
    "profileLink": "https://www.linkedin.com/in/bbaxley/",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  },
  {
    "name": "Anshul Khandelwal",
    "role": "Chief Marketing and Revenue Officer at Ola",
    "bio": "Anshul Khandelwal is the Chief Marketing and Revenue Officer at Ola, with 12 years of experience in driving growth, P&L management, and marketing across e-commerce, mobility, and education sectors.",
    "photo": "https://d2o2utebsixu4k.cloudfront.net/Anshul-5a33b7ae0ded44da89e782193023c471.webp",
    "companyName": "OLA",
    "companyLogo": "https://d2o2utebsixu4k.cloudfront.net/OLA-Electric-IPO-GMP-abff3038c7294b93a4cfcf3a525f23c8.webp",
    "profileLink": "https://www.linkedin.com/in/anshulkhandelwal/",
    "socialLinkType": "Linkedin",
    "socialLinkLabel": "LinkedIn Profile"
  }
];

export const EDGE_STEPS: EdgeStep[] = [
  {
    "stepLabel": "Step 1: Learn smarter",
    "titleHighlight": "Learn",
    "titleRest": " with expert-curated content",
    "subtitle": "Build the right skills, the right way.",
    "stat1Value": "40+",
    "stat1Label": "Hours of learning content",
    "stat2Value": "76%",
    "stat2Label": "Learner satisfaction rate",
    "ctaText": "Start learning",
    "bgColor": "#011F10",
    "badgeBg": "#06351E",
    "strokeColor": "#D4A246",
    "buttonBg": "#D4A246",
    "buttonText": "#011F10",
    "mutedColor": "#B8CBBF",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Image%201%20%282%29-25d62fd834d141a9bbfe7ffb19e22bb9.webp",
    "targetSection": "trending-ai"
  },
  {
    "stepLabel": "Step 2: Improve practically",
    "titleHighlight": "Improve",
    "titleRest": " with real-world practice",
    "subtitle": "Practice smart. Perform better.",
    "stat1Value": "650+",
    "stat1Label": "Real-world case studies",
    "stat2Value": "250+",
    "stat2Label": "Industry experts & mentors",
    "ctaText": "Get interview ready",
    "bgColor": "#02361C",
    "badgeBg": "#0A4E2B",
    "strokeColor": "#E3B864",
    "buttonBg": "#E3B864",
    "buttonText": "#011F10",
    "mutedColor": "#E3B864",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Image%202%20%281%29-b6dcaed490354013b66955badb5a24d7.webp",
    "targetSection": "popular-programs"
  },
  {
    "stepLabel": "Step 3: Flourish confidently",
    "titleHighlight": "Flourish",
    "titleRest": " with professional recognition",
    "subtitle": "Get noticed by top employers.",
    "stat1Value": "93.5%",
    "stat1Label": "Positive career impact",
    "stat2Value": "4.8/5",
    "stat2Label": "Career support rating",
    "ctaText": "Get job-ready",
    "bgColor": "#123C2D",
    "badgeBg": "#1E5441",
    "strokeColor": "#F0D08A",
    "buttonBg": "#F0D08A",
    "buttonText": "#011F10",
    "mutedColor": "#E6D6B0",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Image%203-1f50d4f7d7524c9daf96e30f43c3563a.webp",
    "targetSection": "testimonials"
  },
  {
    "stepLabel": "Step 4: Transform boldly",
    "titleHighlight": "Transform",
    "titleRest": " your career outcomes",
    "subtitle": "Make your next big move.",
    "stat1Value": "150K+",
    "stat1Label": "Global learners",
    "stat2Value": "90+",
    "stat2Label": "Career specialisations",
    "ctaText": "Land your dream role",
    "bgColor": "#5C3F0E",
    "badgeBg": "#7A5416",
    "strokeColor": "#F5E6C4",
    "buttonBg": "#F5E6C4",
    "buttonText": "#011F10",
    "mutedColor": "#E8D5AE",
    "image": "https://d2o2utebsixu4k.cloudfront.net/Image%204%20%281%29-edac9b37f6d3468dbf3ae0f948fa1a5d.webp",
    "targetSection": "leadership-roles"
  }
];

export const AWARDS: AwardItem[] = [
  {
    "title": "YouTube Works Award",
    "subtitle": "Winner 2023",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/YT-26d62ae20ba94b8ba3afc49e33570e2a.svg"
  },
  {
    "title": "FT / IFC Awards",
    "subtitle": "Special Commendation",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/FT-374dd3647d7c489da1531a62c9735476.svg"
  },
  {
    "title": "BW Top Education Brands",
    "subtitle": "EdTech of the Year 2023",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/BW_Awards-1ab3184f090e4bfa97f69d29e25c65c9.svg"
  },
  {
    "title": "Hurun India 500",
    "subtitle": "Recognised Leader",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Hurun_Burgundy_Private-161ffe21c3a04137977e16b9a867861d.svg"
  },
  {
    "title": "Brandon Hall Group",
    "subtitle": "Gold Award Excellence",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/BHGroup-4fc3ba459d764fea9f9c601df0978bac.svg"
  },
  {
    "title": "Economic Times",
    "subtitle": "Most Promising Brand",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/ET-505fb679526c4beebed5fece1ceea79d.svg"
  },
  {
    "title": "VC Circle Awards",
    "subtitle": "Education Co. of the Year",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/MD2-7046d4668af24476a2b15c30aae126e1.svg"
  },
  {
    "title": "AmbitionBox",
    "subtitle": "Employee Choice Award",
    "logo": "https://d2o2utebsixu4k.cloudfront.net/Untitled%20design-7ea35b59dce14e698f4080165ff90bd1.svg"
  }
];

export const SUPPORT_CARDS = [
  {
    id: 'india',
    title: 'Indian Nationals',
    phone: '+971 58 597 7487',
    tel: 'tel:+971585977487',
    note: 'WhatsApp & Call · 7 days a week',
    flagUrl: '/assets/india-flag.svg',
  },
  {
    id: 'foreign',
    title: 'Foreign Nationals',
    phone: '+971 58 597 7487',
    tel: 'tel:+971585977487',
    note: 'International Desk · WhatsApp & Callback',
    flagUrl: '/assets/international-globe.svg',
  },
];

export const FOOTER_ROWS: FooterColumn[][] = [
  [
    {
      "name": "FLEXZO",
      "links": [
        {
          "label": "About Us",
          "url": "https://www.upgrad.com/about/"
        },
        {
          "label": "Careers",
          "url": "https://www.upgrad.com/careers/"
        },
        {
          "label": "FLEXZO Blog",
          "url": "https://www.upgrad.com/blog/"
        },
        {
          "label": "FLEXZO Tutorials",
          "url": "https://www.upgrad.com/tutorials/"
        },
        {
          "label": "Resources",
          "url": "https://www.upgrad.com/learn/"
        },
        {
          "label": "FLEXZO Free Courses",
          "url": "https://www.upgrad.com/free-courses/"
        },
        {
          "label": "For Teams and Business",
          "url": "https://www.upgrad-enterprise.com/"
        },
        {
          "label": "Study Abroad",
          "url": "https://www.upgrad.com/study-abroad/"
        }
      ]
    },
    {
      "name": "Support",
      "links": [
        {
          "label": "Contact",
          "url": "https://www.upgrad.com/contact/"
        },
        {
          "label": "Offline Centres",
          "url": "https://www.upgrad.com/offline-centres/"
        },
        {
          "label": "Grievance Redressal",
          "url": "https://programs.upgrad.com/complaint-forum"
        },
        {
          "label": "Terms & Conditions",
          "url": "https://www.upgrad.com/terms/"
        },
        {
          "label": "Privacy Policy",
          "url": "https://www.upgrad.com/privacy/"
        },
        {
          "label": "CSR Policy",
          "url": "https://cdn.upgrad.com/upgradcdn/UpGrad/doc/UEPL_CSR+Policy.pdf"
        },
        {
          "label": "Report a Vulnerability",
          "url": "https://www.upgrad.com/report-a-vulnerability/"
        },
        {
          "label": "Annual Returns",
          "url": "https://d2o2utebsixu4k.cloudfront.net/AC6463124_Signed_08102026-1-7a3b3562f5984dcb8ea95f6e9efc5ca2.pdf"
        },
        {
          "label": "Sitemap",
          "url": "https://www.upgrad.com/html-sitemap/"
        }
      ]
    }
  ],
  [
    {
      "name": "Trending MBA Skills",
      "links": [
        {
          "label": "MBA In Finance",
          "url": "https://www.upgrad.com/mba-course/mba-in-finance/"
        },
        {
          "label": "MBA In Healthcare Management",
          "url": "https://www.upgrad.com/mba-course/mba-in-healthcare-management/"
        },
        {
          "label": "MBA In Business Analytics",
          "url": "https://www.upgrad.com/mba-course/mba-in-business-analytics/"
        },
        {
          "label": "MBA In HRM",
          "url": "https://www.upgrad.com/mba-course/mba-in-hr-human-resource-management/"
        },
        {
          "label": "MBA In Operations Management",
          "url": "https://www.upgrad.com/mba-course/mba-in-operations-management/"
        },
        {
          "label": "MBA In Marketing",
          "url": "https://www.upgrad.com/mba-course/mba-in-marketing/"
        },
        {
          "label": "MBA In Information Technology",
          "url": "https://www.upgrad.com/mba-course/mba-in-information-technology/"
        },
        {
          "label": "MBA In International Business",
          "url": "https://www.upgrad.com/mba-course/mba-in-international-business/"
        },
        {
          "label": "MBA In Supply Chain Management",
          "url": "https://www.upgrad.com/mba-course/mba-in-supply-chain-management/"
        },
        {
          "label": "MBA In Entrepreneurship",
          "url": "https://www.upgrad.com/mba-course/mba-in-entrepreneurship/"
        }
      ]
    },
    {
      "name": "Trending AI Skills",
      "links": [
        {
          "label": "NLP Courses",
          "url": "https://www.upgrad.com/artificial-intelligence-course/nlp-natural-language-processing/"
        },
        {
          "label": "Tableau Courses",
          "url": "https://www.upgrad.com/artificial-intelligence-course/tableau/"
        },
        {
          "label": "Deep Learning Courses",
          "url": "https://www.upgrad.com/artificial-intelligence-course/deep-learning/"
        }
      ]
    },
    {
      "name": "Trending Data Science Skills",
      "links": [
        {
          "label": "Data Analysis",
          "url": "https://www.upgrad.com/data-science-course/data-analysis/"
        },
        {
          "label": "Hypothesis Testing",
          "url": "https://www.upgrad.com/data-science-course/hypothesis-testing/"
        },
        {
          "label": "Inferential Statistics",
          "url": "https://www.upgrad.com/data-science-course/inferential-statistics/"
        },
        {
          "label": "Linear Algebra For Analysis",
          "url": "https://www.upgrad.com/data-science-course/linear-algebra-for-analysis/"
        },
        {
          "label": "Linear Regression",
          "url": "https://www.upgrad.com/data-science-course/linear-regression/"
        },
        {
          "label": "Logistic Regression",
          "url": "https://www.upgrad.com/data-science-course/logistic-regression/"
        }
      ]
    },
    {
      "name": "Trending Digital Marketing Skills",
      "links": [
        {
          "label": "Social Media Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/social-media-marketing/"
        },
        {
          "label": "Performance Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/performance-marketing/"
        },
        {
          "label": "Advertising Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/advertising/"
        },
        {
          "label": "Marketing Analytics Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/marketing-analytics/"
        },
        {
          "label": "Email Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/email-marketing/"
        },
        {
          "label": "Influencer Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/influencer-marketing/"
        },
        {
          "label": "SEM Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/sem-search-engine-marketing/"
        },
        {
          "label": "Affiliate Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/affiliate-marketing/"
        }
      ]
    }
  ],
  [
    {
      "name": "Course by Category",
      "links": [
        {
          "label": "Generative AI and Agentic AI Courses Online",
          "url": "https://www.upgrad.com/gen-ai-and-agentic-ai-programs/"
        },
        {
          "label": "Artificial Intelligence Courses Online: IIT, IIM, IIIT",
          "url": "https://www.upgrad.com/artificial-intelligence-course/"
        },
        {
          "label": "Doctor of Business Administration (DBA)",
          "url": "https://www.upgrad.com/doctor-of-business-administration-dba-courses/"
        },
        {
          "label": "Machine Learning Courses Online",
          "url": "https://www.upgrad.com/machine-learning-courses/"
        },
        {
          "label": "Data Science Courses",
          "url": "https://www.upgrad.com/data-science-course/"
        },
        {
          "label": "Online MBA Courses",
          "url": "https://www.upgrad.com/mba-course/"
        },
        {
          "label": "Online Digital Marketing Courses",
          "url": "https://www.upgrad.com/digital-marketing-courses/"
        },
        {
          "label": "Management Courses Online",
          "url": "https://www.upgrad.com/management-program/"
        },
        {
          "label": "Education Course Online",
          "url": "https://www.upgrad.com/education-courses/"
        }
      ]
    },
    {
      "name": "Trending Programs",
      "links": [
        {
          "label": "GenAI for Business Leaders",
          "url": "https://www.upgrad.com/generative-ai-for-business-leaders-iiit-bangalore/"
        },
        {
          "label": "Executive Doctor of Business Administration",
          "url": "https://www.upgrad.com/doctor-of-business-administration-ssbm/"
        },
        {
          "label": "MBA from O.P.Jindal Global University (Career Acceleration Program)",
          "url": "https://www.upgrad.com/op-jindal-career-acceleration-program/"
        },
        {
          "label": "Edgewood MBA & DBA",
          "url": "https://www.upgrad.com/mba-dba-edgewood-college/"
        },
        {
          "label": "Masters in International Accounting and Finance (Integrated with ACCA, UK)",
          "url": "https://www.upgrad.com/msc-international-finance-and-accounting-jindal-global-university/"
        },
        {
          "label": "MBA from O.P.Jindal Global University",
          "url": "https://www.upgrad.com/mba-business-and-law-opj-global-university/"
        },
        {
          "label": "Post Graduate (PG) Program in Data Science",
          "url": "https://www.upgrad.com/data-science-pgd-iiitb/"
        },
        {
          "label": "Dual Master of Education (M.Ed.) and Doctor of Education (Ed.D.) Degree Program",
          "url": "https://www.upgrad.com/dual-degree-in-education-med-and-edd-from-edgewood-college/"
        },
        {
          "label": "MBA from Golden Gate University",
          "url": "https://www.upgrad.com/mba-from-golden-gate-university/"
        }
      ]
    },
    {
      "name": "Free Course by Category",
      "links": [
        {
          "label": "Free Digital Marketing Courses Online",
          "url": "https://www.upgrad.com/free-courses/digital-marketing/"
        },
        {
          "label": "Free Soft Skills Courses Online",
          "url": "https://www.upgrad.com/free-courses/soft-skills-online/"
        },
        {
          "label": "Free IT & Technology Courses Online",
          "url": "https://www.upgrad.com/free-courses/it-technology/"
        },
        {
          "label": "Free Internship Programs",
          "url": "https://www.upgrad.com/internzip/"
        },
        {
          "label": "Free MBA and Management Courses Online",
          "url": "https://www.upgrad.com/free-courses/mba-and-management/"
        },
        {
          "label": "Free Law Courses Online",
          "url": "https://www.upgrad.com/free-courses/law/"
        },
        {
          "label": "Free Career Planning Courses Online",
          "url": "https://www.upgrad.com/free-courses/career-planning/"
        }
      ]
    },
    {
      "name": "Latest Blogs",
      "links": [
        {
          "label": "Generative AI Course Fees and Duration in India: Complete Guide",
          "url": "https://www.upgrad.com/blog/generative-ai-course-fees-and-duration/"
        },
        {
          "label": "Management Consultant Resume: Best Writing Guide & Examples",
          "url": "https://www.upgrad.com/blog/management-consultant-resume/"
        },
        {
          "label": "How to Become a Software Tester: Skills, Certifications & Salary",
          "url": "https://www.upgrad.com/blog/how-to-become-a-software-tester/"
        },
        {
          "label": "Data Types in Tableau Explained: Use Cases and Practical Examples",
          "url": "https://www.upgrad.com/blog/data-types-in-tableau/"
        },
        {
          "label": "Chief Innovation Officer Job Description: Salary, Top Companies, and Future",
          "url": "https://www.upgrad.com/blog/chief-innovation-officer-job-description/"
        },
        {
          "label": "Talent Acquisition Manager Job Description: Salary, Top Companies, and Future",
          "url": "https://www.upgrad.com/blog/talent-acquisition-manager-job-description/"
        },
        {
          "label": "Learning Agent in AI: Architecture, Types, Examples, and Real-World Applications",
          "url": "https://www.upgrad.com/blog/learning-agent-in-ai/"
        },
        {
          "label": "Prompt Engineer Qualifications: What You Need to Get Started",
          "url": "https://www.upgrad.com/blog/what-qualification-do-i-need-to-become-prompt-engineer/"
        }
      ]
    }
  ],
  [
    {
      "name": "Top Destinations for Study Abroad",
      "links": [
        {
          "label": "Study in USA",
          "url": "https://www.upgrad.com/study-abroad/usa/"
        },
        {
          "label": "Study in Germany",
          "url": "https://www.upgrad.com/study-abroad/germany/"
        },
        {
          "label": "Study in Ireland",
          "url": "https://www.upgrad.com/study-abroad/ireland/"
        },
        {
          "label": "Study in Finland",
          "url": "https://www.upgrad.com/study-abroad/finland/"
        },
        {
          "label": "Study in UK",
          "url": "https://www.upgrad.com/study-abroad/uk/"
        },
        {
          "label": "Study in Australia",
          "url": "https://www.upgrad.com/study-abroad/australia/"
        },
        {
          "label": "Study in France",
          "url": "https://www.upgrad.com/study-abroad/france/"
        },
        {
          "label": "Study in Canada",
          "url": "https://www.upgrad.com/study-abroad/canada/"
        }
      ]
    },
    {
      "name": "Universities by Country",
      "links": [
        {
          "label": "Universities in USA",
          "url": "https://www.upgrad.com/study-abroad/usa/universities/"
        },
        {
          "label": "Universities in Germany",
          "url": "https://www.upgrad.com/study-abroad/germany/universities/"
        },
        {
          "label": "Universities in France",
          "url": "https://www.upgrad.com/study-abroad/france/universities/"
        },
        {
          "label": "Universities in UAE",
          "url": "https://www.upgrad.com/study-abroad/uae/universities/"
        },
        {
          "label": "Universities in Ireland",
          "url": "https://www.upgrad.com/study-abroad/ireland/universities/"
        },
        {
          "label": "Universities in Australia",
          "url": "https://www.upgrad.com/study-abroad/australia/universities/"
        },
        {
          "label": "Universities in Canada",
          "url": "https://www.upgrad.com/study-abroad/canada/universities/"
        },
        {
          "label": "Universities in UK",
          "url": "https://www.upgrad.com/study-abroad/uk/universities/"
        },
        {
          "label": "Universities in Netherlands",
          "url": "https://www.upgrad.com/study-abroad/netherlands/universities/"
        },
        {
          "label": "Universities in Singapore",
          "url": "https://www.upgrad.com/study-abroad/singapore/universities/"
        }
      ]
    },
    {
      "name": "Study Abroad Exams",
      "links": [
        {
          "label": "IELTS Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/ielts/overview/"
        },
        {
          "label": "SAT Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/sat/overview/"
        },
        {
          "label": "GMAT Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/gmat/overview/"
        },
        {
          "label": "GRE Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/gre/overview/"
        },
        {
          "label": "PTE Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/pte/overview/"
        },
        {
          "label": "TOEFL Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/toefl/overview/"
        },
        {
          "label": "OET Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/oet/overview/"
        },
        {
          "label": "ACT Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/act/overview/"
        },
        {
          "label": "PLAB Exam",
          "url": "https://www.upgrad.com/study-abroad/exam/plab/overview/"
        }
      ]
    },
    {
      "name": "Masters by Country",
      "links": [
        {
          "label": "Masters in USA",
          "url": "https://www.upgrad.com/study-abroad/usa/masters/"
        },
        {
          "label": "Masters in Germany",
          "url": "https://www.upgrad.com/study-abroad/germany/masters/"
        },
        {
          "label": "Masters in France",
          "url": "https://www.upgrad.com/study-abroad/france/masters/"
        },
        {
          "label": "Masters in UAE",
          "url": "https://www.upgrad.com/study-abroad/uae/masters/"
        },
        {
          "label": "Masters in Ireland",
          "url": "https://www.upgrad.com/study-abroad/ireland/masters/"
        },
        {
          "label": "Masters in Australia",
          "url": "https://www.upgrad.com/study-abroad/australia/masters/"
        },
        {
          "label": "Masters in Canada",
          "url": "https://www.upgrad.com/study-abroad/canada/masters/"
        },
        {
          "label": "Masters in UK",
          "url": "https://www.upgrad.com/study-abroad/uk/masters/"
        },
        {
          "label": "Masters in Netherlands",
          "url": "https://www.upgrad.com/study-abroad/netherlands/masters/"
        },
        {
          "label": "Masters in Singapore",
          "url": "https://www.upgrad.com/study-abroad/singapore/masters/"
        }
      ]
    }
  ]
];
