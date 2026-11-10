/**
 * Authentic School Asset Registry for St. Paul's High School – Kevote
 * 
 * Default authentic image URLs provided for the demo website.
 * These URLs are configured as the central registry so they can easily
 * be updated or converted to permanent local assets upon official approval.
 */

export interface SchoolAsset {
  id: string;
  label: string;
  placeholderText: string;
  path: string;
  description: string;
  category: string;
}

export const schoolAssets: Record<string, SchoolAsset> = {
  logo: {
    id: "logo",
    label: "Official School Crest",
    placeholderText: "OFFICIAL ST. PAUL'S KEVOTE SCHOOL LOGO",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/29067102_155629695103772_4060564374874488832_n.png?stp=dst-png&cstp=mx246x166&ctp=s246x166&_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=ARoRQP8jGB4Q7kNvwGOfuS3&_nc_oc=Adohy6Jx9Kn35PD3pe5iTPAi5AKbh5Kst3wlQLtbEyZyeda0p2GTZxB6utVxGFnt_M4&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=6cJ4B4q6PWVcJWMGKtKc-Q&_nc_ss=7b2a8&oh=00_AQTlk2b0y7gCXGrm8IbOJWljUewKD60lu7OcAxnqOVfRWA&oe=6B1A751A",
    description: "Official shield emblem featuring school motto 'Jishinde Ushinde'",
    category: "Branding"
  },
  gate: {
    id: "gate",
    label: "Main School Gate",
    placeholderText: "MAIN SCHOOL GATE / ENTRANCE",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/474190636_1510121752987886_1012587944489556438_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=C_aIQU-QSFoQ7kNvwF1BF4_&_nc_oc=AdoUIg4_IizM5IQRufQ2dC0vFprCl8mI60smrVVVkUnQLD_aHUXj47a04qAYFlze5s8&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=xsETeqSxrfyRGIdPCGlSNQ&_nc_ss=7b2a8&oh=00_AQQwNsuA8TCjtViT78t-v1oXxqdwLn4_jVgyiH6sfN1Q8Q&oe=6AF8ABC4",
    description: "Official entrance gate and security checkpoint of St. Paul's Kevote",
    category: "Campus"
  },
  compound: {
    id: "compound",
    label: "School Compound",
    placeholderText: "AUTHENTIC SCHOOL COMPOUND PHOTO",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t1.6435-9/31543405_167181640615244_4638511267466706944_n.jpg?stp=dst-jpg_tt6&cstp=mx780x1040&ctp=s780x1040&_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=hQP5kb6ZYGAQ7kNvwHDu7hr&_nc_oc=AdpoD5PvNCSzRxGSgNfSNljNRYEpUgnAFunYwcEQnqbFHOnrSUI-1Q7a-CU-IcMD7KY&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=Ugq7xXr9F8K7IOZYyGPdJQ&_nc_ss=7b2a8&oh=00_AQSK_vNFFun_j9HxVYASADxUp2wdjPmqgwuhfuoIL87Uvg&oe=6B1A68B3",
    description: "Scenic campus grounds and academic blocks nestled in Kevote, Embu",
    category: "Campus"
  },
  bus: {
    id: "bus",
    label: "School Bus",
    placeholderText: "BABA YAO SCHOOL BUS",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/474326632_1510121739654554_4079188141109184912_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Ux5iDOpknjQQ7kNvwHoAJt1&_nc_oc=Adqyi5Pco2ySOmleoS6Fls62jWFKUj1VQ-MkfA32_LBigLoA8tZCvGtFMARjjXs_yNs&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=zEbgcq5BMu7BpZQfrxm2eQ&_nc_ss=7b2a8&oh=00_AQSjZOXpmM0k3-RhDn_4PNfA90iFeMa_NcMn-yfE_nRF3Q&oe=6AF8BAE3",
    description: "Official school bus known as 'Baba Yao' used for transport and tours",
    category: "Transport"
  },
  dormitory: {
    id: "dormitory",
    label: "School Dormitory",
    placeholderText: "SCHOOL DORMITORY",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/487483844_1107174504756203_8678924208829037287_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x561&ctp=s1280x561&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=-XF_qr9PcmUQ7kNvwHvCiZa&_nc_oc=Adr2cUf7f_VaHAAvNacwAOm6WBVApR3UlWtaragCGjD6c7ORYnOneoGDekhjfR3NYDY&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=TwX3p0ylO7Z9yL1CMK8_QA&_nc_ss=7b2a8&oh=00_AQR6Q6BHGAQE2iptB10iHjqSj5dQVALhBIWyUxtTfVxSnQ&oe=6AF8D6DE",
    description: "Boarding dormitories housing our male boarding learners",
    category: "Boarding"
  },
  bakery: {
    id: "bakery",
    label: "School Bakery",
    placeholderText: "SCHOOL BAKERY",
    path: "https://scontent-mba2-1.xx.fbcdn.net/v/t39.30808-6/487998315_1108473351292985_9210795225383047104_n.jpg?stp=dst-jpg_tt6&cstp=mx1016x762&ctp=s1016x762&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=YSoaLM1EcV8Q7kNvwEdjAup&_nc_oc=AdoGadeJTNM6XUxR_sm7OO2LNv9JiH7pZ3Ip5q6TJk70VtXiTJxPJnXo6xvK_1ch_74&_nc_zt=23&_nc_ht=scontent-mba2-1.xx&_nc_gid=f_Xa4c8DCqz2859QCsXA9w&_nc_ss=7b2a8&oh=00_AQQuo0FgEF3pd6maYJDMn_YR5JCp66SzblinG7bC6juOig&oe=6AF8BE07",
    description: "On-campus bakery providing fresh daily bread for students",
    category: "Facilities"
  },
  students: {
    id: "students",
    label: "Students & Brotherhood",
    placeholderText: "AUTHENTIC ST. PAUL'S STUDENTS PHOTO",
    path: "https://www.facebook.com/photo/?fbid=977431747730480&set=gm.506530865692375",
    description: "Active learners and brotherhood community at St. Paul's Kevote",
    category: "School Life"
  },
  principal: {
    id: "principal",
    label: "Principal Photograph",
    placeholderText: "PRINCIPAL PHOTOGRAPH",
    path: "https://www.facebook.com/photo/?fbid=2545573869253132&set=a.124676254676251",
    description: "Chief Principal Mr. Simon Njagi",
    category: "Administration"
  },
  laboratories: {
    id: "laboratories",
    label: "Science & Computer Laboratories",
    placeholderText: "AUTHENTIC SCIENCE & COMPUTER LABS",
    path: "https://tse2.mm.bing.net/th/id/OIP.f7coRHx6LiFPvjqcPG6wQQHaFH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Biology, Chemistry, Physics, and ICT facilities",
    category: "Academics"
  },
  sports: {
    id: "sports",
    label: "School Sports Field",
    placeholderText: "AUTHENTIC SCHOOL SPORTS GROUNDS",
    path: "https://img.freepik.com/premium-photo/school-field-photo_931878-1453.jpg",
    description: "Athletics and ball games fields",
    category: "School Life"
  }
};
