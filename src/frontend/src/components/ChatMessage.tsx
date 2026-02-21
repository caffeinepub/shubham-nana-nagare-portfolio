interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
  index: number;
}

export default function ChatMessage({ message, index }: ChatMessageProps) {
  return (
    <div
      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-fadeInUp`}
      style={{
        animation: `fadeInUp 0.3s ease-out ${index * 50}ms both`,
      }}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-lg ${
          message.isUser
            ? 'bg-electric-blue/20 border border-electric-blue text-white'
            : 'bg-neon-cyan/10 border border-neon-cyan text-neon-cyan glow-message'
        }`}
      >
        <p className="text-sm">{message.text}</p>
      </div>
    </div>
  );
}
