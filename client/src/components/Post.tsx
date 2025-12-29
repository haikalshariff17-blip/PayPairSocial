import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostProps {
  author: string;
  handle: string;
  avatar: string;
  badge?: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
  reposts: number;
  image?: string;
}

export function Post({ author, handle, avatar, badge, content, time, likes, comments, reposts, image }: PostProps) {
  return (
    <div className="p-4 border-b border-gray-200 hover:bg-secondary/30 transition-colors">
      <div className="flex gap-3">
        <Avatar className="h-10 w-10 border border-gray-300">
          <AvatarImage src={avatar} />
          <AvatarFallback>{author[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="font-bold text-sm text-foreground truncate">{author}</span>
              {badge && (
                <span className="text-[10px] font-bold text-white bg-orange-600 px-1.5 py-0.5 rounded-sm whitespace-nowrap">
                  {badge}
                </span>
              )}
              <span className="text-muted-foreground text-xs truncate">{handle}</span>
            </div>
            <span className="text-muted-foreground text-xs whitespace-nowrap">{time}</span>
          </div>
          
          <p className="text-sm text-foreground mt-1 leading-normal whitespace-pre-wrap">
            {content}
          </p>

          {image && (
            <div className="mt-3 rounded-xl overflow-hidden border border-gray-200">
              <img src={image} alt="Post content" className="w-full h-auto object-cover max-h-64" />
            </div>
          )}

          <div className="flex items-center justify-between mt-3 text-muted-foreground max-w-xs">
            <button className="flex items-center gap-1 text-xs hover:text-blue-400 transition-colors group">
              <MessageCircle className="w-4 h-4 group-hover:bg-blue-500/10 rounded-full p-0.5 box-content transition-colors" />
              <span>{comments}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-green-400 transition-colors group">
              <Repeat2 className="w-4 h-4 group-hover:bg-green-500/10 rounded-full p-0.5 box-content transition-colors" />
              <span>{reposts}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-pink-400 transition-colors group">
              <Heart className="w-4 h-4 group-hover:bg-pink-500/10 rounded-full p-0.5 box-content transition-colors" />
              <span>{likes}</span>
            </button>
            <button className="flex items-center gap-1 text-xs hover:text-blue-400 transition-colors">
              <Share className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
