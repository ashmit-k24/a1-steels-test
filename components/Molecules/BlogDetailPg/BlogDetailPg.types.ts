interface BlogBannerProps {
  data: any;
  isLoading: boolean;
}
interface ContentData {
  content?: {
    rendered?: string;
  };
}

interface ContentSectionProps {
  data: ContentData;
}

interface Post {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  featured_image_url?: string;
}

interface RecentPostsProps {
  category?: number;
}
