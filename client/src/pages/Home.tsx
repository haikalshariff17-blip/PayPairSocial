import { Navigation, TopBar } from "@/components/Navigation";
import { Post } from "@/components/Post";
import { TrendingTopic } from "@/components/TrendingTopic";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";

import userAvatar from '@assets/Screen_Shot_2025-12-29_at_3.26.47_PM_1767040012655.png';

interface PostWithUser {
  id: string;
  content: string;
  image: string | null;
  likes: number;
  comments: number;
  reposts: number;
  createdAt: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar: string | null;
    bio: string | null;
  };
}

async function fetchPosts(): Promise<PostWithUser[]> {
  const response = await fetch("/api/posts");
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
}

export default function Home() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Timeline" />
      <Tabs defaultValue="all" className="w-full">
        <div className="sticky top-[73px] z-30 bg-background/90 backdrop-blur-sm border-b border-gray-200 px-4 py-2">
          <TabsList className="w-full bg-secondary p-1 rounded-lg h-9">
            <TabsTrigger value="all" className="flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs text-muted-foreground">All</TabsTrigger>
            <TabsTrigger value="following" className="flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs text-muted-foreground">Following</TabsTrigger>
            <TabsTrigger value="popular" className="inline-flex items-center justify-center whitespace-nowrap px-3 py-1 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs bg-[#080606] text-[#ffffff]">Popular</TabsTrigger>
          </TabsList>
        </div>

        <div className="max-w-md mx-auto bg-background min-h-[calc(100vh-110px)]">
          <TabsContent value="all" className="mt-0">
            <div className="p-4 border-b border-gray-200">
              <div className="flex gap-3">
                <img src={userAvatar} alt="You" className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1 bg-secondary rounded-2xl px-4 py-2.5 text-muted-foreground text-sm cursor-text">What's top of mind? </div>
              </div>
            </div>

            {isLoading ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                Loading posts...
              </div>
            ) : posts && posts.length > 0 ? (
              posts.map((post) => (
                <Post 
                  key={post.id}
                  author={post.user.displayName}
                  handle={`@${post.user.username}`}
                  avatar={post.user.avatar || "https://github.com/shadcn.png"}
                  time={formatDistanceToNow(new Date(post.createdAt), { addSuffix: false })}
                  content={post.content}
                  image={post.image || undefined}
                  likes={post.likes}
                  comments={post.comments}
                  reposts={post.reposts}
                  badge={post.user.bio || undefined}
                />
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No posts yet.
              </div>
            )}
          </TabsContent>

          <TabsContent value="following" className="mt-0">
             <div className="p-8 text-center text-muted-foreground text-sm">
                No posts from people you follow yet.
             </div>
          </TabsContent>

          <TabsContent value="popular" className="mt-0">
            <div className="bg-secondary/30 py-2 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider sticky top-0 backdrop-blur-sm z-10 border-b border-gray-200">
               Trending Topics
            </div>
            
            <TrendingTopic 
              author="Elaine L."
              avatar="https://github.com/shadcn.png"
              badge="SME '26"
              stats={{ friends: 24, reviews: 100, photos: 263 }}
              rating={5}
              time="1 month ago"
              content="Ohmygoodness. This project is a must try. The new L2 scaling solution is AMAZING. Perfectly smooth transaction experience, packed with so much utility and the gas fees were so low. One was minimal and the other was basically zero so it was sweet and very user friendly..."
              image="https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=1974&auto=format&fit=crop"
              reactions={{ helpful: 1, thanks: 1, love: 1, ohNo: 0 }}
            />

            <TrendingTopic 
              author="Nat N."
              avatar="https://github.com/shadcn.png"
              stats={{ friends: 0, reviews: 28, photos: 20 }}
              rating={3}
              time="9 days ago"
              content="Market is good, but what was really frustrating is that it took so long to bridge my assets. I hope they improve the cross-chain interoperability soon."
              reactions={{ helpful: 0, thanks: 0, love: 0, ohNo: 0 }}
            />

            <TrendingTopic 
              author="Crypto King"
              avatar="https://github.com/shadcn.png"
              badge="Top Analyst"
              stats={{ friends: 1500, reviews: 450, photos: 890 }}
              rating={5}
              time="2 days ago"
              content="Bitcoin hitting $100k is inevitable. The institutional demand is unlike anything we've seen before. If you're not paying attention to the ETF inflows, you're missing the bigger picture."
              reactions={{ helpful: 240, thanks: 120, love: 500, ohNo: 2 }}
            />
          </TabsContent>
        </div>
      </Tabs>
      <Navigation />
    </div>
  );
}
