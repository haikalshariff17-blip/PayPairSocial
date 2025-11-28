import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostProps {
  author: string;
  handle: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
  reposts: number;
  image?: string;
}

export function Post({ author, handle, avatar, content, time, likes, comments, reposts, image }: PostProps) {
  return (
    <div className="p-4 border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
      <div className="flex gap-3">
        <Avatar className="h-10 w-10 border border-gray-100">
          <AvatarImage src={avatar} />
          <AvatarFallback>{author[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="font-bold text-sm text-gray-900 truncate">{author}</span>
              <span className="text-gray-500 text-xs truncate">{handle}</span>
            </div>
            <span className="text-gray-400 text-xs whitespace-nowrap">{time}</span>
          </div>
          
          <p className="text-sm text-gray-800 mt-1 leading-normal whitespace-pre-wrap">
            {content}
          </p>

          {image && (
            <div className="mt-3 rounded-xl overflow-hidden border border-gray-100">
              <img src={image} alt="Post content" className="w-full h-auto object-cover max-h-64" />
            </div>
          )}

          <div className="flex items-center justify-between mt-3 text-gray-400 max-w-xs">
            <button className="flex items-center gap-1 text-xs hover:text-blue-500 transition-colors group">
              <MessageCircle className="w-4 h-4 group-hover:bg-blue-50 rounded-full p-0.5 box-content transition-colors" />
              <span>{comments}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-green-500 transition-colors group">
              <Repeat2 className="w-4 h-4 group-hover:bg-green-50 rounded-full p-0.5 box-content transition-colors" />
              <span>{reposts}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-pink-500 transition-colors group">
              <Heart className="w-4 h-4 group-hover:bg-pink-50 rounded-full p-0.5 box-content transition-colors" />
              <span>{likes}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-blue-500 transition-colors">
              <Share className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
