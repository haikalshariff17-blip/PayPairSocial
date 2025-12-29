import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Lightbulb, Hand, Heart, Frown, Users, Camera, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrendingTopicProps {
  author: string;
  avatar: string;
  badge?: string;
  stats: {
    friends: number;
    reviews: number;
    photos: number;
  };
  rating: number; // 1-5
  time: string;
  content: string;
  image?: string;
  reactions: {
    helpful: number;
    thanks: number;
    love: number;
    ohNo: number;
  };
}

export function TrendingTopic({ author, avatar, badge, stats, rating, time, content, image, reactions }: TrendingTopicProps) {
  return (
    <div className="p-4 border-b border-gray-200 bg-background">
      {/* Header: User Info */}
      <div className="flex gap-3 mb-3">
        <Avatar className="h-10 w-10 border border-gray-300">
          <AvatarImage src={avatar} />
          <AvatarFallback>{author[0]}</AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-foreground">{author}</span>
            {badge && (
              <span className="text-[10px] font-bold text-white bg-orange-600 px-1.5 py-0.5 rounded-sm">
                {badge}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{stats.friends}</span>
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              <span>{stats.reviews}</span>
            </div>
            <div className="flex items-center gap-1">
              <Camera className="w-3 h-3" />
              <span>{stats.photos}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rating & Time */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-5 h-5 rounded-[4px] flex items-center justify-center",
                i < rating ? "bg-red-600" : "bg-gray-200"
              )}
            >
              <Star className="w-3 h-3 text-white fill-white" />
            </div>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>

      {/* Content */}
      <p className="text-sm text-foreground mb-3 leading-relaxed">
        {content}
      </p>

      {/* Image */}
      {image && (
        <div className="mb-4 rounded-lg overflow-hidden border border-gray-200">
          <img src={image} alt="Review content" className="w-full h-48 object-cover" />
        </div>
      )}

      {/* Reaction Buttons */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <button className="flex flex-col items-center gap-1 group">
          <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Lightbulb className="w-5 h-5 text-gray-500" />
          </div>
          <span className="text-[10px] text-muted-foreground">Helpful {reactions.helpful > 0 && reactions.helpful}</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 group">
          <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Hand className="w-5 h-5 text-gray-500" />
          </div>
          <span className="text-[10px] text-muted-foreground">Thanks {reactions.thanks > 0 && reactions.thanks}</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Heart className="w-5 h-5 text-gray-500" />
          </div>
          <span className="text-[10px] text-muted-foreground">Love this {reactions.love > 0 && reactions.love}</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Frown className="w-5 h-5 text-gray-500" />
          </div>
          <span className="text-[10px] text-muted-foreground">Oh no {reactions.ohNo > 0 && reactions.ohNo}</span>
        </button>
      </div>
    </div>
  );
}
