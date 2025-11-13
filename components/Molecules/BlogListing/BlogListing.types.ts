// interface Category {
//   name: string;
//   slug: string;
// }

// interface CardData {
//   reading_time: number;
//   date: string;
//   author_name: string | undefined;
//   content: string;
//   yoast_head_json: string;
//   featured_image_url: string;
//   imageAlt?: string;
//   title: string;
//   description: string;
//   linkHref: string;
//   slug: string;
// }

// interface CardSectionProps {
//   data: CardData[];
//   allBlogs: number | undefined;
//   currentPage: number;
//   setPage: (page: number) => void;
//   setCategory: (category: string) => void;
//   refetch: () => void;
//   isLoading?: boolean;
//   categories: Category[];
// }

// interface Post {
//   id: number;
//   slug: string;
//   title: {
//     rendered: string;
//   };
//   content: {
//     rendered: string;
//   };
//   featured_image_url?: string;
// }

// interface RecentPostsProps {
//   category?: number;
//   data?: string;
// }

// interface AuthorSectionProps {
//   data: {
//     slug: string;
//     title: { rendered: string };
//     content: { rendered: string };
//     date: string;
//     featured_image_url: string;
//     author_name: string;
//     author_profile_image: string;
//     author_designation: string;
//     acf: {
//       additional_featured_image: {
//         url: string;
//       };
//     };
//   }[];
// }
