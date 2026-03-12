export async function getTopAnime(count = 13) {
  // This would typically fetch from your anime API
  // For demo purposes, returning mock data
  const animeList = [
    {
      id: "1",
      title: "One Piece",
      description: "Monkey D. Luffy wants to become the King of all pirates.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Action", "Adventure", "Comedy"],
    },
    {
      id: "2",
      title: "Demon Slayer",
      description: "Tanjiro Kamado sets out to become a demon slayer to avenge his family.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Action", "Supernatural"],
    },
    {
      id: "3",
      title: "Blue Lock",
      description: "Japan's top soccer prospects compete to become the world's best striker.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Sports", "Psychological"],
    },
    {
      id: "4",
      title: "Blue Box",
      description: "A sports romance between a badminton player and a basketball player.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Romance", "Sports"],
    },
    {
      id: "5",
      title: "Bleach",
      description: "Ichigo Kurosaki gains the powers of a Soul Reaper and must protect the living world.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Action", "Supernatural"],
    },
    {
      id: "6",
      title: "Rurouni Kenshin",
      description: "A former assassin seeks redemption in Meiji-era Japan.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Action", "Historical"],
    },
    {
      id: "7",
      title: "Re:Zero",
      description: "Subaru Natsuki is transported to a fantasy world where he can return by death.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Fantasy", "Psychological"],
    },
    {
      id: "8",
      title: "My Star Season 2",
      description: "The continuing story of an aspiring idol's journey to stardom.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Music", "Drama"],
    },
    {
      id: "9",
      title: "Attack on Titan",
      description: "Humanity fights for survival against man-eating giants.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Action", "Dark Fantasy"],
    },
    {
      id: "10",
      title: "My Hero Academia",
      description: "In a world where most people have superpowers, a boy born without them strives to become a hero.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Superhero", "Action"],
    },
    {
      id: "11",
      title: "Jujutsu Kaisen",
      description: "A boy joins a secret organization of Jujutsu Sorcerers to fight cursed spirits.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Supernatural", "Action"],
    },
    {
      id: "12",
      title: "Haikyuu!!",
      description: "A high school volleyball team aims for the national championship.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Sports", "Comedy"],
    },
    {
      id: "13",
      title: "Death Note",
      description: "A high school student discovers a notebook that kills anyone whose name is written in it.",
      coverImage:
        "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
      genres: ["Psychological", "Thriller"],
    },
  ]

  return animeList.slice(0, count)
}

export async function getAnimeDetails(id: string) {
  // This would typically fetch from your anime API
  // For demo purposes, returning mock data
  const anime = {
    id,
    title: "Sample Anime",
    description: "This is a sample anime description.",
    coverImage:
      "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
    status: "Ongoing",
    studios: ["Studio A", "Studio B"],
    genres: ["Action", "Adventure"],
    episodes: [
      {
        id: "ep1",
        number: 1,
        title: "Episode 1",
        thumbnail:
          "https://sjc.microlink.io/69D5KTQuXeqT9fRUmP95ioCPwvi8K6PhGbrKTOVMN8u61mqtWsDtlrENsBov5cvdtuwgkP01qaNazr8kgTQ3Dg.jpeg",
        videoUrl: "https://example.com/video1.m3u8",
        fallbackVideoUrl: "https://example.com/video1.mp4",
      },
      // Add more episodes as needed
    ],
  }

  return anime
}

