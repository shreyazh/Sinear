export const mockStories = [
  {
    id: '1',
    user: {
      name: 'Priya Sharma',
      avatar: 'https://images.forbesindia.com/media/images/2022/Feb/img_178811_priyasharmazestmoney.jpg',
    },
    isViewed: false,
  },
  {
    id: '2',
    user: {
      name: 'Ramesh Kumar',
      avatar: 'https://media.licdn.com/dms/image/v2/D5603AQGytt7KydIv9Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1672741940124?e=2147483647&v=beta&t=TTQkhP_s-TwNCUE2EXaTPNBYzlPHyWEyO7YhRJmRBWo',
    },
    isViewed: true,
  },
  {
    id: '3',
    user: {
      name: 'Madhulika Auntie',
      avatar: 'https://media.istockphoto.com/id/1349340136/photo/portrait-of-a-happy-senior-woman.jpg?s=612x612&w=0&k=20&c=TlS1DcZPcrkl_tszG8qJLivpualsXqyDCu7Ha5iKZrA=',
    },
    isViewed: false,
  },
];

export const mockPosts = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Dr. Rajesh Mehta',
      avatar: 'https://www.chkd.org/media/eltdv2wp/mehtarajesh2024-web.jpg',
      isVerified: true,
    },
    content: 'Good morning everyone! Remember to take your morning walk today. A simple 20-minute walk can significantly improve your cardiovascular health and boost your mood for the entire day. ☀️',
    image: 'https://health-e.in/wp-content/uploads/2023/09/family-shape-figure-with-heart-stethoscope.webp',
    likes: 45,
    comments: 12,
    shares: 3,
    timestamp: '2 hours ago',
    liked: false,
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Sunita Saxena',
      avatar: 'https://lawfaculty.du.ac.in/userfiles/images/DEANS/IMG-20230928-WA0032.jpg',
      isVerified: false,
    },
    content: 'Made fresh karela sabzi today using my grandmother\'s recipe. The secret is to remove the bitterness by salting it for 30 minutes first. Would love to share the complete recipe with anyone interested! 🥬',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    likes: 23,
    comments: 8,
    shares: 2,
    timestamp: '4 hours ago',
    liked: true,
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Pandit Shailendra Pandey',
      avatar: 'https://static.tak.live/cms/content/i6se_main_1755101703540.jpg',
      isVerified: true,
    },
    content: 'Today is an auspicious day for new beginnings. Mercury is in a favorable position which makes it perfect for starting new projects or making important decisions. Wishing everyone a blessed day! 🙏',
    likes: 67,
    comments: 15,
    shares: 8,
    timestamp: '6 hours ago',
    liked: false,
  },
];