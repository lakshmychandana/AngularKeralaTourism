import { Component } from '@angular/core';
import { Card } from "../card/card";

@Component({
  selector: 'app-district',
  imports: [Card],
  templateUrl: './district.html',
  styleUrl: './district.css'
})
export class District {

  district=[
    {
      id: 1,
      title: "Trivandrum",
      discription: "Trivandrum, the capital of Kerala, is known for its rich cultural heritage and beautiful beaches.",
      imgaLink: "https://media.istockphoto.com/id/615090784/photo/sri-padmanabhaswamy-temple-in-trivandrum-kerala-india.jpg?s=612x612&w=0&k=20&c=VhLxq50RnsosdI1-l8R3a2Xa4kfjTVVIQJagI9UDzdE="
    },

        {
      id: 2,
      title: "Kollam",
      discription: "Trivandrum, the capital of Kerala, is known for its rich cultural heritage and beautiful beaches.",
      imgaLink: "https://s7ap1.scene7.com/is/image/incredibleindia/jatayuppara-sree-kodanda-rama-temple-kollam-kerala-1-attr-hero?qlt=82&ts=1742154785858"
    },

        {
      id: 3,
      title: "Pathanamthitta",
      discription: "Pathanamthitta, known as the spiritual heart of Kerala, is famous for the Sabarimala temple and lush greenery.",
      imgaLink: "https://www.dtpcpathanamthitta.com/images/share-img.webp"
    },

     {
    id: 4,
    title: "Alappuzha",
    discription: "Known for its backwaters and houseboats.",
    imgaLink: "https://media.istockphoto.com/id/1435366688/photo/kerala-backwaters-houseboat-trip.jpg?s=612x612&w=0&k=20&c=UwD5rDw2tGDxdtboWQ-Gux1-3Bz00yEqPeCHOhOAZzs="
  },
  {
    id: 5,
    title: "Kottayam",
    discription: "Famous for its literacy and rubber plantations.",
    imgaLink: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7C558PozTKwsKXVKMMFzwp6FfxpguMvXQNg&s"
  },
  {
    id: 6,
    title: "Idukki",
    discription: "Known for hill stations and the Idukki dam.",
    imgaLink: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRlb-32J37FZk_uvfEiC8tYk2Ueb7QFoqs2w&s"
  },
  {
    id: 7,
    title: "Ernakulam",
    discription: "Home to Kochi, a major port city.",
    imgaLink: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Kochi_Skyline.jpg/330px-Kochi_Skyline.jpg"
  },
  {
    id: 8,
    title: "Thrissur",
    discription: "Cultural capital, famous for Thrissur Pooram.",
    imgaLink: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/4b/a2/1c/athirapally-falls-in.jpg?w=600&h=-1&s=1"
  },
  {
    id: 9,
    title: "Palakkad",
    discription: "Known for Palakkad Gap and forts.",
    imgaLink: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Palakkad_Fort_5.jpg"
  },
  {
    id: 10,
    title: "Malappuram",
    discription: "Rich in history and Islamic culture.",
    imgaLink: "https://vushii.com/uploads/1456363959_Cheruppadi%20Mala,%20Malappuram4.jpg"
  },
  {
    id: 11,
    title: "Kozhikode",
    discription: "Where Vasco da Gama first landed in India.",
    imgaLink: "https://img.traveltriangle.com/blog/wp-content/uploads/2025/03/Kozhikode-Beach.jpeg"
  },
  {
    id: 12,
    title: "Wayanad",
    discription: "Popular for wildlife and hill stations.",
    imgaLink: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Blue%2C_Green_%26_White.jpg/1200px-Blue%2C_Green_%26_White.jpg"
  },
  {
    id: 13,
    title: "Kannur",
    discription: "Famous for Theyyam and beaches.",
    imgaLink: "https://assets-news.housing.com/news/wp-content/uploads/2022/09/02151433/places-to-visit-in-kannur-shutterstock_1604282707-1200x700-compressed.jpg"
  },
  {
    id: 14,
    title: "Kasaragod",
    discription: "Known for Bekal Fort and cultural diversity.",
    imgaLink: "https://www.keralaindiavacation.com/images/page-images/kasaragod-header-m.jpg"
  }



  ]
}


