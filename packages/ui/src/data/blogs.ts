// Blogs — full editorial articles. Single source of truth for the
// /blogs index, /blogs/[slug] detail pages, Navbar Resources dropdown, and sitemap.

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "dialogue"; turns: { speaker: "Customer" | "Chatbot"; message: string }[] };

export interface BlogSection {
  id: string;
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readingTime: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const BLOGS: BlogPost[] = [
  {
    slug: "how-ai-chatbots-can-improve-customer-experience",
    title: "How AI Chatbots Can Improve Customer Experience",
    seoTitle: "How AI Chatbots Can Improve Customer Experience | Solvrex",
    description:
      "Explore how AI chatbots improve customer experience through 24/7 support, NLP personalization, faster query resolution, cost efficiency, and industry use cases.",
    category: "AI & Customer Experience",
    readingTime: "10 min read",
    summary:
      "How modern AI chatbots powered by NLP, machine learning, and LLMs help businesses deliver faster, more personalized, and consistent support while balancing automation with human care.",
    imageSrc:
      "https://imageio.forbes.com/specials-images/imageserve/69e6abc775b9b002441cac71/Digital-chatbot--A-I---robot-application--conversation-assistant--AI-Artificial/0x0.jpg?format=jpg&width=480",
    imageAlt: "AI chatbot assistant above a smartphone",
    keyTakeaways: [
      "Round-the-clock support that eliminates waiting queues",
      "Contextual, NLP-driven personalization across channels",
      "Lead qualification, real-time feedback, and lower repetitive load",
      "Hybrid support balancing AI speed with human empathy",
    ],
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        blocks: [
          {
            type: "paragraph",
            text: "In today's rapidly evolving digital world, customer experience has become one of the most important factors determining the success of a business. Customers no longer want to wait hours or even minutes to receive answers to their questions. They expect quick responses, personalized recommendations, seamless communication, and reliable support whenever they need assistance.",
          },
          {
            type: "paragraph",
            text: "As businesses continue to move towards digital platforms, traditional customer support methods are gradually becoming insufficient to meet these growing expectations. Managing large volumes of customer inquiries, providing round-the-clock assistance, and maintaining consistent service quality can be challenging, especially for startups and growing organizations.",
          },
          {
            type: "paragraph",
            text: "This is where Artificial Intelligence (AI) chatbots are transforming the way businesses interact with their customers.",
          },
          {
            type: "paragraph",
            text: "AI chatbots are intelligent software applications designed to communicate with users through text or voice. They use technologies such as Natural Language Processing (NLP), Machine Learning (ML), and, increasingly, Large Language Models (LLMs) to understand customer queries and generate relevant responses.",
          },
          {
            type: "paragraph",
            text: "Unlike traditional rule-based chatbots that follow predefined instructions, modern AI-powered chatbots can understand conversational language, identify user intent, maintain context, and provide more natural and meaningful interactions.",
          },
          {
            type: "paragraph",
            text: "From answering frequently asked questions to assisting with product recommendations, order tracking, appointment scheduling, and technical support, AI chatbots are helping businesses deliver faster, smarter, and more personalized customer experiences.",
          },
          {
            type: "paragraph",
            text: "In this article, we will explore how AI chatbots improve customer experience, their key benefits, real-world applications, implementation strategies, challenges, and their future in customer service.",
          },
        ],
      },
      {
        id: "what-are-ai-chatbots",
        heading: "1. What Are AI Chatbots?",
        blocks: [
          {
            type: "paragraph",
            text: "An AI chatbot is a software-based conversational system that uses artificial intelligence to interact with customers and respond to their questions in a human-like manner.",
          },
          {
            type: "paragraph",
            text: "These chatbots can be integrated into websites, mobile applications, messaging platforms, and social media channels to provide automated customer assistance.",
          },
          {
            type: "paragraph",
            text: "For example, imagine a customer visiting an online shopping website at midnight. They want to know whether a particular product is available, how long delivery will take, or whether they can return an item.",
          },
          {
            type: "paragraph",
            text: "Instead of waiting until the next working day to contact customer support, the customer can simply interact with an AI chatbot and receive immediate assistance.",
          },
          {
            type: "paragraph",
            text: "Modern AI chatbots can perform several tasks, including:",
          },
          {
            type: "bullets",
            items: [
              "Answering customer questions.",
              "Providing product and service information.",
              "Recommending products based on customer preferences.",
              "Tracking orders and delivery updates.",
              "Helping users troubleshoot technical problems.",
              "Collecting customer feedback.",
              "Scheduling appointments and demonstrations.",
              "Guiding customers through registration and onboarding processes.",
            ],
          },
          {
            type: "paragraph",
            text: "The main objective of AI chatbots is not simply to automate conversations but to make customer interactions faster, easier, and more convenient.",
          },
        ],
      },
      {
        id: "support-24-7",
        heading: "2. 24/7 Customer Support and Instant Responses",
        blocks: [
          {
            type: "paragraph",
            text: "One of the biggest advantages of AI chatbots is their ability to provide customer support around the clock.",
          },
          {
            type: "paragraph",
            text: "Traditional customer support systems generally depend on human agents who work during specific business hours. This creates a limitation for customers who need assistance outside those hours.",
          },
          {
            type: "paragraph",
            text: "For example, a customer might visit an e-commerce website at 2 AM and have an urgent question regarding an order. If customer support is unavailable, the customer may leave the website without completing the purchase.",
          },
          {
            type: "paragraph",
            text: "AI chatbots eliminate this limitation by remaining available 24 hours a day, seven days a week.",
          },
          {
            type: "paragraph",
            text: "They can instantly respond to common questions, guide users through basic processes, and provide relevant information without requiring human intervention.",
          },
          {
            type: "subheading",
            text: "How This Improves Customer Experience",
          },
          {
            type: "bullets",
            items: [
              "Reduced waiting time: Customers receive immediate responses rather than waiting in long support queues.",
              "Continuous availability: Users can access assistance regardless of their location or time zone.",
              "Improved convenience: Customers can resolve simple issues whenever it suits them.",
              "Better engagement: Instant assistance reduces the chances of users abandoning a website because they cannot find the information they need.",
            ],
          },
          {
            type: "paragraph",
            text: "For businesses, this means improved service availability without requiring customer support employees to remain available at all times.",
          },
        ],
      },
      {
        id: "personalized-interactions",
        heading: "3. Personalized Customer Interactions",
        blocks: [
          {
            type: "paragraph",
            text: "Modern customers expect businesses to understand their preferences and provide experiences that are relevant to their needs.",
          },
          {
            type: "paragraph",
            text: "Generic responses and irrelevant recommendations can negatively affect customer satisfaction.",
          },
          {
            type: "paragraph",
            text: "AI chatbots can improve personalization by analyzing available customer information, previous interactions, browsing behavior, purchase history, and stated preferences.",
          },
          {
            type: "paragraph",
            text: "For instance, consider an online fashion store where a returning customer frequently searches for formal clothing.",
          },
          {
            type: "paragraph",
            text: "An AI chatbot can use relevant available customer preferences to suggest formal shirts, trousers, or accessories when the customer asks for product recommendations.",
          },
          {
            type: "paragraph",
            text: "Similarly, a travel platform can recommend destinations, accommodation options, and travel packages based on a customer's stated budget and preferences.",
          },
          {
            type: "subheading",
            text: "Ways AI Chatbots Enable Personalization",
          },
          {
            type: "bullets",
            items: [
              "Understanding customer preferences through conversations.",
              "Remembering relevant information when appropriate and permitted.",
              "Providing recommendations based on previous purchases.",
              "Suggesting products based on customer requirements.",
              "Adjusting responses according to customer needs.",
              "Supporting customers throughout their buying journey.",
            ],
          },
          {
            type: "paragraph",
            text: "Personalized interactions make customers feel understood and reduce the effort required to find suitable products or services.",
          },
          {
            type: "paragraph",
            text: "However, businesses must handle customer information responsibly and ensure that personalization follows applicable privacy and data protection requirements.",
          },
        ],
      },
      {
        id: "faster-query-resolution",
        heading: "4. Faster Query Resolution and Reduced Customer Effort",
        blocks: [
          {
            type: "paragraph",
            text: "Customer satisfaction is strongly influenced by how easily customers can solve their problems.",
          },
          {
            type: "paragraph",
            text: "If a customer has to navigate multiple website pages, contact different departments, or repeatedly explain the same issue, the overall experience becomes frustrating.",
          },
          {
            type: "paragraph",
            text: "AI chatbots simplify this process by allowing customers to describe their problems in natural language.",
          },
          {
            type: "paragraph",
            text: "For example, instead of navigating through several pages to find a refund policy, a customer can simply ask:",
          },
          {
            type: "quote",
            text: "\"How can I request a refund for my recent order?\"",
          },
          {
            type: "paragraph",
            text: "The chatbot can identify the intent behind the question and provide the relevant instructions.",
          },
          {
            type: "paragraph",
            text: "More advanced chatbots can also connect with business systems to retrieve order information, initiate eligible requests, or guide customers through the refund process.",
          },
          {
            type: "subheading",
            text: "Benefits of Faster Query Resolution",
          },
          {
            type: "bullets",
            items: [
              "Fewer unnecessary steps for customers.",
              "Reduced dependence on manual customer support.",
              "Faster access to relevant information.",
              "More efficient problem-solving.",
              "Improved overall customer satisfaction.",
            ],
          },
          {
            type: "paragraph",
            text: "The easier it becomes for customers to resolve their problems, the more likely they are to continue using a company's products and services.",
          },
        ],
      },
      {
        id: "improved-customer-engagement",
        heading: "5. Improved Customer Engagement",
        blocks: [
          {
            type: "paragraph",
            text: "Customer engagement refers to the interactions customers have with a business across different communication channels.",
          },
          {
            type: "paragraph",
            text: "Maintaining consistent engagement is essential for building strong customer relationships.",
          },
          {
            type: "paragraph",
            text: "AI chatbots help businesses engage with customers through interactive and conversational experiences.",
          },
          {
            type: "paragraph",
            text: "Rather than presenting customers with static information, chatbots allow users to ask questions, explore services, receive recommendations, and get assistance through an ongoing conversation.",
          },
          {
            type: "paragraph",
            text: "For example, a customer visiting a software company's website might not understand which subscription plan is suitable for their business.",
          },
          {
            type: "paragraph",
            text: "An AI chatbot can ask a few relevant questions about the customer's requirements, business size, and expected usage before recommending an appropriate solution.",
          },
          {
            type: "paragraph",
            text: "This interactive approach encourages customers to explore services and understand available options.",
          },
          {
            type: "paragraph",
            text: "Businesses can also use chatbots to:",
          },
          {
            type: "bullets",
            items: [
              "Welcome new website visitors.",
              "Explain products and services.",
              "Guide customers through registration.",
              "Share relevant announcements.",
              "Collect customer feedback.",
              "Assist users during onboarding.",
            ],
          },
          {
            type: "paragraph",
            text: "By making communication more interactive, AI chatbots help businesses create stronger connections with their audiences.",
          },
        ],
      },
      {
        id: "consistent-multi-channel-support",
        heading: "6. Consistent Customer Support Across Multiple Channels",
        blocks: [
          {
            type: "paragraph",
            text: "Customers interact with businesses through different platforms, including websites, mobile applications, email, social media, and messaging services.",
          },
          {
            type: "paragraph",
            text: "Managing all these communication channels separately can create inconsistencies in customer support.",
          },
          {
            type: "paragraph",
            text: "For example, a customer might receive one answer through a website chatbot and a different answer from a social media support representative.",
          },
          {
            type: "paragraph",
            text: "AI chatbots can help businesses maintain consistent communication by connecting with centralized knowledge bases and approved business information.",
          },
          {
            type: "paragraph",
            text: "When integrated properly, chatbots can be deployed across multiple platforms while following the same communication guidelines and support policies.",
          },
          {
            type: "subheading",
            text: "Common Platforms for AI Chatbot Integration",
          },
          {
            type: "bullets",
            items: [
              "Company websites.",
              "Mobile applications.",
              "WhatsApp Business.",
              "Facebook Messenger.",
              "Instagram messaging.",
              "Customer support portals.",
              "E-commerce platforms.",
            ],
          },
          {
            type: "paragraph",
            text: "This approach allows customers to interact with businesses through their preferred communication channels.",
          },
          {
            type: "paragraph",
            text: "A well-integrated chatbot can also help maintain conversation context when customers move between supported channels, provided the necessary identity and integration systems are in place.",
          },
        ],
      },
      {
        id: "reduce-operational-costs",
        heading: "7. AI Chatbots Help Businesses Reduce Operational Costs",
        blocks: [
          {
            type: "paragraph",
            text: "Providing high-quality customer support requires investment in employees, infrastructure, training, and communication systems.",
          },
          {
            type: "paragraph",
            text: "For startups and small businesses, maintaining a large customer support team can be financially challenging.",
          },
          {
            type: "paragraph",
            text: "AI chatbots provide an opportunity to automate repetitive customer service activities and improve operational efficiency.",
          },
          {
            type: "paragraph",
            text: "For example, a business receiving hundreds of daily inquiries about product availability, pricing, delivery policies, and operating hours can use an AI chatbot to handle many of these routine questions.",
          },
          {
            type: "paragraph",
            text: "Human employees can then focus on more complex issues that require judgment, empathy, negotiation, or specialized knowledge.",
          },
          {
            type: "subheading",
            text: "How Businesses Benefit",
          },
          {
            type: "bullets",
            items: [
              "Lower repetitive workload: Chatbots handle common questions and reduce the number of routine inquiries reaching human agents.",
              "Better resource allocation: Employees can concentrate on tasks that require human expertise.",
              "Scalable support: Businesses can handle increasing volumes of customer conversations without expanding support teams at the same rate.",
              "Reduced response delays: Automated systems can process multiple conversations simultaneously.",
            ],
          },
          {
            type: "paragraph",
            text: "However, AI chatbots are not completely free to operate. Businesses must consider development, integration, hosting, API usage, maintenance, security, and monitoring costs.",
          },
          {
            type: "paragraph",
            text: "The real value comes from improving efficiency and allocating human resources more effectively.",
          },
        ],
      },
      {
        id: "natural-language-processing",
        heading: "8. Better Customer Experience Through Natural Language Processing",
        blocks: [
          {
            type: "paragraph",
            text: "Natural Language Processing (NLP) is one of the core technologies behind modern AI chatbots.",
          },
          {
            type: "paragraph",
            text: "It enables computer systems to understand, interpret, and generate human language.",
          },
          {
            type: "paragraph",
            text: "Traditional chatbots generally depend on predefined keywords or fixed response patterns. If customers ask questions differently from the expected format, these systems may fail to provide relevant answers.",
          },
          {
            type: "paragraph",
            text: "NLP-powered chatbots can understand different ways of expressing the same requirement.",
          },
          {
            type: "paragraph",
            text: "For example, the following questions communicate a similar intent:",
          },
          {
            type: "bullets",
            items: [
              "\"Where is my order?\"",
              "\"Can you check my delivery status?\"",
              "\"Has my package been shipped?\"",
              "\"When will my product arrive?\"",
            ],
          },
          {
            type: "paragraph",
            text: "An intelligent chatbot can identify that all these questions relate to order tracking.",
          },
          {
            type: "paragraph",
            text: "Modern conversational systems can also use contextual information to understand follow-up questions.",
          },
          {
            type: "paragraph",
            text: "For example:",
          },
          {
            type: "dialogue",
            turns: [
              { speaker: "Customer", message: "\"What is the price of your premium plan?\"" },
              { speaker: "Chatbot", message: "\"The premium plan costs ₹999 per month.\"" },
              { speaker: "Customer", message: "\"What about the yearly subscription?\"" },
            ],
          },
          {
            type: "paragraph",
            text: "A context-aware chatbot can understand that the customer is asking about the annual price of the same premium plan rather than treating the question as an unrelated query.",
          },
          {
            type: "paragraph",
            text: "This creates a smoother and more natural conversational experience.",
          },
        ],
      },
      {
        id: "lead-generation-and-conversion",
        heading: "9. Improved Lead Generation and Customer Conversion",
        blocks: [
          {
            type: "paragraph",
            text: "AI chatbots are not limited to customer support. They can also help businesses generate leads and improve their sales processes.",
          },
          {
            type: "paragraph",
            text: "A website visitor may be interested in a product or service but might not be ready to contact the sales team directly.",
          },
          {
            type: "paragraph",
            text: "An AI chatbot can initiate a conversation, understand the visitor's requirements, and collect relevant information.",
          },
          {
            type: "paragraph",
            text: "For example, a software development company can use a chatbot to ask visitors:",
          },
          {
            type: "bullets",
            items: [
              "What type of software are you looking for?",
              "Are you interested in web development or mobile application development?",
              "What is your estimated project budget?",
              "When are you planning to start the project?",
            ],
          },
          {
            type: "paragraph",
            text: "Based on the responses, the chatbot can categorize the inquiry and direct qualified prospects to the appropriate sales representative.",
          },
          {
            type: "subheading",
            text: "How AI Chatbots Support Lead Generation",
          },
          {
            type: "numbered",
            items: [
              "Engage website visitors through conversational messages.",
              "Identify potential customers based on their requirements.",
              "Collect relevant contact and business information with consent.",
              "Categorize leads according to predefined criteria.",
              "Schedule meetings or product demonstrations.",
              "Transfer qualified leads to the sales team.",
            ],
          },
          {
            type: "paragraph",
            text: "This reduces manual lead qualification work and helps sales teams prioritize promising opportunities.",
          },
          {
            type: "paragraph",
            text: "For startups, this can be particularly useful because it allows them to maintain customer engagement even when a dedicated sales representative is unavailable.",
          },
        ],
      },
      {
        id: "real-time-feedback-and-insights",
        heading: "10. Real-Time Customer Feedback and Business Insights",
        blocks: [
          {
            type: "paragraph",
            text: "Understanding customer expectations is essential for improving products and services.",
          },
          {
            type: "paragraph",
            text: "Traditional feedback collection methods often depend on surveys, emails, or manual customer interviews.",
          },
          {
            type: "paragraph",
            text: "However, many customers do not complete lengthy feedback forms.",
          },
          {
            type: "paragraph",
            text: "AI chatbots provide a simpler way to collect feedback through short conversational interactions.",
          },
          {
            type: "paragraph",
            text: "For example, after resolving a support request, a chatbot can ask:",
          },
          {
            type: "quote",
            text: "\"Was this solution helpful?\"",
          },
          {
            type: "paragraph",
            text: "Customers can respond immediately without navigating to another page.",
          },
          {
            type: "paragraph",
            text: "Businesses can analyze collected feedback to identify recurring issues, common complaints, and areas that require improvement.",
          },
          {
            type: "subheading",
            text: "Important Insights Businesses Can Collect",
          },
          {
            type: "bullets",
            items: [
              "Frequently asked customer questions.",
              "Common product-related problems.",
              "Customer satisfaction ratings.",
              "Reasons for customer dissatisfaction.",
              "Popular products and services.",
              "Common reasons for purchase abandonment.",
              "Customer preferences and expectations.",
            ],
          },
          {
            type: "paragraph",
            text: "With appropriate analytics tools, businesses can identify patterns across thousands of interactions.",
          },
          {
            type: "paragraph",
            text: "These insights can support better product development, marketing strategies, and customer service decisions.",
          },
        ],
      },
      {
        id: "ecommerce",
        heading: "11. AI Chatbots in E-Commerce",
        blocks: [
          {
            type: "paragraph",
            text: "E-commerce is one of the industries where AI chatbots can significantly improve the customer journey.",
          },
          {
            type: "paragraph",
            text: "Online shoppers frequently need assistance before, during, and after making a purchase.",
          },
          {
            type: "paragraph",
            text: "AI chatbots can provide support throughout these stages.",
          },
          {
            type: "subheading",
            text: "Before Purchase",
          },
          {
            type: "bullets",
            items: [
              "Recommend products based on customer requirements.",
              "Explain product features and specifications.",
              "Compare available products.",
              "Provide pricing and availability information.",
              "Suggest suitable alternatives.",
            ],
          },
          {
            type: "subheading",
            text: "During Purchase",
          },
          {
            type: "bullets",
            items: [
              "Help customers understand the checkout process.",
              "Answer questions about payment methods.",
              "Explain available discounts and offers.",
              "Assist with shopping cart-related questions.",
            ],
          },
          {
            type: "subheading",
            text: "After Purchase",
          },
          {
            type: "bullets",
            items: [
              "Provide order tracking information.",
              "Explain shipping and delivery policies.",
              "Guide customers through return procedures.",
              "Answer warranty-related questions.",
              "Assist with basic complaint registration.",
            ],
          },
          {
            type: "paragraph",
            text: "For example, a customer looking for a laptop with 16 GB RAM, a powerful processor, and a specific budget can interact with an AI chatbot to narrow down available options.",
          },
          {
            type: "paragraph",
            text: "Instead of manually browsing dozens of products, the customer receives recommendations based on their requirements.",
          },
          {
            type: "paragraph",
            text: "This makes online shopping more convenient and improves the overall purchasing experience.",
          },
        ],
      },
      {
        id: "banking-and-financial-services",
        heading: "12. AI Chatbots in Banking and Financial Services",
        blocks: [
          {
            type: "paragraph",
            text: "The banking and financial services industry handles large volumes of customer inquiries every day.",
          },
          {
            type: "paragraph",
            text: "Customers frequently require information about account services, transaction status, credit cards, loan eligibility, payment procedures, and banking policies.",
          },
          {
            type: "paragraph",
            text: "AI chatbots can help financial institutions automate routine customer interactions.",
          },
          {
            type: "paragraph",
            text: "Common applications include:",
          },
          {
            type: "bullets",
            items: [
              "Providing information about banking products.",
              "Explaining loan application procedures.",
              "Answering credit card-related questions.",
              "Sharing information about branch locations.",
              "Guiding users through digital banking services.",
              "Providing general information about transactions.",
            ],
          },
          {
            type: "paragraph",
            text: "For example, a customer who wants to understand the eligibility requirements for a personal loan can ask an AI chatbot and receive relevant information.",
          },
          {
            type: "paragraph",
            text: "However, financial services require strong security and privacy controls. Sensitive operations, identity verification, financial transactions, and account-specific information must be handled through secure, authorized systems.",
          },
          {
            type: "paragraph",
            text: "Chatbots should also transfer complex or sensitive matters to qualified human representatives whenever necessary.",
          },
        ],
      },
      {
        id: "healthcare",
        heading: "13. AI Chatbots in Healthcare",
        blocks: [
          {
            type: "paragraph",
            text: "Healthcare organizations can also use AI chatbots to improve administrative communication and patient convenience.",
          },
          {
            type: "paragraph",
            text: "Patients often need basic information about appointments, consultation timings, available services, hospital locations, and documentation requirements.",
          },
          {
            type: "paragraph",
            text: "AI chatbots can help simplify these interactions.",
          },
          {
            type: "paragraph",
            text: "Some common applications include:",
          },
          {
            type: "bullets",
            items: [
              "Appointment scheduling.",
              "Appointment reminders.",
              "Sharing hospital information.",
              "Explaining registration procedures.",
              "Providing general information about healthcare services.",
              "Guiding patients through administrative processes.",
            ],
          },
          {
            type: "paragraph",
            text: "For example, a patient visiting a hospital website can use a chatbot to check available appointment slots and understand the booking procedure.",
          },
          {
            type: "paragraph",
            text: "However, healthcare chatbots must be designed carefully. They should not replace qualified medical professionals or independently diagnose medical conditions.",
          },
          {
            type: "paragraph",
            text: "Medical information must be accurate, appropriately reviewed, and handled with strict privacy and security measures.",
          },
        ],
      },
      {
        id: "hybrid-customer-support",
        heading: "14. AI Chatbots and Human Customer Support: Finding the Right Balance",
        blocks: [
          {
            type: "paragraph",
            text: "Although AI chatbots offer several advantages, they cannot completely replace human interaction.",
          },
          {
            type: "paragraph",
            text: "There are situations where customers need empathy, emotional understanding, complex problem-solving, or personalized decision-making.",
          },
          {
            type: "paragraph",
            text: "For example, consider a customer who has received a damaged product and is extremely dissatisfied.",
          },
          {
            type: "paragraph",
            text: "A chatbot can collect order information, explain the replacement procedure, and initiate an eligible complaint.",
          },
          {
            type: "paragraph",
            text: "However, if the customer has a complicated issue or requires an exception to company policy, a human representative may be better equipped to resolve the situation.",
          },
          {
            type: "paragraph",
            text: "This is why businesses should adopt a hybrid customer support model.",
          },
          {
            type: "subheading",
            text: "AI Chatbots Can Handle",
          },
          {
            type: "bullets",
            items: [
              "Frequently asked questions.",
              "Basic product inquiries.",
              "Order tracking.",
              "Appointment scheduling.",
              "Routine troubleshooting.",
            ],
          },
        ],
      },
    ],
  },
];

export function getBlog(slug: string): BlogPost | undefined {
  return BLOGS.find((b) => b.slug === slug);
}
