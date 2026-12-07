export interface Service {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  iconName: 'Compass' | 'Palette' | 'Sparkles' | 'Video' | 'Youtube' | 'Share2' | 'TrendingUp' | 'Camera' | 'Film';
  deliverables: string[];
  tag: string;
}

export const SERVICES_SECTION_HEADLINE = "Everything your brand needs, from one team.";

export const SERVICES: Service[] = [
  {
    id: "brand-strategy",
    number: "01",
    title: "Brand Strategy",
    shortDescription: "Find what makes your brand different, who it’s for and how it should talk.",
    iconName: "Compass",
    deliverables: ["Market & competitor research", "Brand positioning", "Tone of voice & messaging", "Content & campaign plans"],
    tag: "Foundation"
  },
  {
    id: "branding-design",
    number: "02",
    title: "Branding & Design",
    shortDescription: "Logos, colours, typography and brand guidelines that keep everything you put out consistent.",
    iconName: "Palette",
    deliverables: ["Logo & visual identity", "Brand guidelines", "Packaging & print", "Social media templates"],
    tag: "Identity"
  },
  {
    id: "content-creation",
    number: "03",
    title: "Content Creation",
    shortDescription: "Reels, shorts and posts planned around hooks and stories that stop the scroll.",
    iconName: "Sparkles",
    deliverables: ["Reels & Shorts", "Monthly content calendars", "Scripts & hooks", "Creative direction"],
    tag: "Creative"
  },
  {
    id: "video-production",
    number: "04",
    title: "Video Production",
    shortDescription: "Brand films, ads and YouTube videos — from script and storyboard to the final shoot.",
    iconName: "Video",
    deliverables: ["Brand films & ads", "YouTube video shoots", "Scripts & storyboards", "Lighting & sound on set"],
    tag: "Cinema"
  },
  {
    id: "youtube-management",
    number: "05",
    title: "YouTube Management",
    shortDescription: "We run your channel end to end: editing, thumbnails, titles and uploads that grow watch time.",
    iconName: "Youtube",
    deliverables: ["Long-form video editing", "Thumbnails & titles", "Upload & channel management", "Growth reporting"],
    tag: "Growth"
  },
  {
    id: "social-media-management",
    number: "06",
    title: "Social Media Management",
    shortDescription: "Planning, posting and community management, so your brand shows up every week.",
    iconName: "Share2",
    deliverables: ["Monthly content plan", "Posting & scheduling", "Comments & DMs", "Monthly reports"],
    tag: "Presence"
  },
  {
    id: "performance-marketing",
    number: "07",
    title: "Performance Marketing",
    shortDescription: "Paid ads on Meta, Google and YouTube, with creatives built to convert and results you can track.",
    iconName: "TrendingUp",
    deliverables: ["Ad creatives", "Meta, Google & YouTube ads", "Landing page advice", "Performance reports"],
    tag: "Scale"
  },
  {
    id: "photography",
    number: "08",
    title: "Photography",
    shortDescription: "Product, food, brand and event photography for your website, social media and ads.",
    iconName: "Camera",
    deliverables: ["Product & food shoots", "Brand & team photos", "Event coverage", "Edited, ready-to-post images"],
    tag: "Stills"
  },
  {
    id: "post-production",
    number: "09",
    title: "Post Production",
    shortDescription: "Editing, colour, sound, motion graphics and captions that make every video feel finished.",
    iconName: "Film",
    deliverables: ["Video editing", "Colour grading", "Sound design & mixing", "Motion graphics & captions"],
    tag: "Craft"
  }
];
