import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-blog',
  templateUrl: './our-blog.component.html'
})
export class OurBlogComponent implements OnInit {
  


  List: any[] = [
    {
      image: './assets/images/partners/p.png',
      name:  'PacketFabric',
      // time: 'September 26, 2019 ',
      title: 'PacketFabric launches the first AI native Network as a Service platform enabling instant natural language pricing and provisioning',
      info:'Click here for more information',
      subtitle: "https://www.prnewswire.com/news-releases/packetfabric-launches-the-first-ai-native-network-as-a-service-platform-enabling-instant-natural-language-pricing-and-provisioning-302628286.html"
      // desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
    },
    
    // {
    //   img: './assets/images/partners/1.png',
    //   name:  'British Telecom',
    //   // time: 'September 26, 2019 ',
    //   title: 'Press',
    //   // desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
    // },
    
    
  ]
  constructor() { }

  ngOnInit() {
  }

}
