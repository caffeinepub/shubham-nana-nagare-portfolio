export function getChatResponse(userInput: string): string {
  const input = userInput.toLowerCase().trim();

  // Who is Shubham?
  if (
    input.includes('who is shubham') ||
    input.includes('tell me about shubham') ||
    input.includes('about shubham')
  ) {
    return "Shubham Nana Nagare is a B.Tech CSE (AIML) student at Sanjivani University, Kopargaon, Maharashtra. He's passionate about Artificial Intelligence, Large Language Models, and scalable AI systems. His long-term goal is to develop powerful LLM models and contribute to India's AI ecosystem.";
  }

  // What is BharatGPT?
  if (
    input.includes('bharatgpt') ||
    input.includes('bharat gpt') ||
    input.includes('what is bharatgpt')
  ) {
    return "BharatGPT is one of Shubham's flagship projects - a Large Language Model specifically tailored for Indian languages and cultural context. It addresses the gap in existing LLMs that lack deep understanding of Indian languages and regional nuances. BharatGPT achieved 92% accuracy in Hindi language understanding and supports 10+ Indian languages!";
  }

  // What are his skills?
  if (
    input.includes('skills') ||
    input.includes('what can he do') ||
    input.includes('expertise') ||
    input.includes('technologies')
  ) {
    return "Shubham has expertise in multiple areas:\n\n• Programming: Java, Python, JavaScript\n• AI/ML: LLM Concepts, Prompt Engineering, Model Evaluation, AI Workflows\n• Tools: Git, VS Code, MongoDB\n• Web Development: React, Tailwind CSS\n\nHe specializes in building intelligent systems and working with Large Language Models!";
  }

  // Projects
  if (input.includes('project') || input.includes('work')) {
    return "Shubham has worked on several impressive projects including Flowsense (AI workflow automation), BharatGPT (Indian language LLM), Quantum Project (quantum computing in AI), IPL Dashboard (cricket analytics), and a College Website System. Each project demonstrates his expertise in AI and full-stack development!";
  }

  // Experience
  if (input.includes('experience') || input.includes('internship')) {
    return "Shubham completed an LLM-focused internship where he worked on LLM evaluation, AI model assessment, workflow optimization, and gained exposure to real-world AI systems. This experience strengthened his expertise in Large Language Models and production AI systems.";
  }

  // Contact
  if (input.includes('contact') || input.includes('reach') || input.includes('email')) {
    return "You can reach Shubham at:\n• Email: shubhamnagare83@gmail.com\n• LinkedIn: linkedin.com/in/shubham-nagare-71006331b/\n• GitHub: github.com/shubhamnagare83";
  }

  // Default response
  return "I'm here to help! You can ask me about:\n• Who is Shubham?\n• What is BharatGPT?\n• What are his skills?\n• His projects and experience\n• How to contact him";
}
