const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns');
const ArtForm = require('./models/ArtForm');

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const artForms = [
  // ================= 6 FEATURED CARDS =================
  {
    title: 'Dot Mandala',
    slug: 'dot-mandala',
    type: 'featured',
    description: 'A beautiful pattern created using repeated dots and symmetrical designs.',
    imageUrl: '/images/dot mandala.jpeg',
  },
  {
    title: 'Sketching',
    slug: 'sketching',
    type: 'featured',
    description: 'A form of drawing that captures ideas using lines and shading.',
    imageUrl: '/images/sketching.jpeg',
  },
  {
    title: 'Madhubani',
    slug: 'madhubani-featured',
    type: 'featured',
    description: 'Traditional Indian folk art with bright colors and detailed patterns.',
    imageUrl: '/images/madhubani.jpeg',
  },
  {
    title: 'Paper Quilling',
    slug: 'paper-quilling',
    type: 'featured',
    description: 'Art created by rolling and shaping paper strips into designs.',
    imageUrl: '/images/paper quilling.jpeg',
  },
  {
    title: 'Water Color',
    slug: 'water-color',
    type: 'featured',
    description: 'Painting technique using transparent water-based colors.',
    imageUrl: '/images/water color.jpeg',
  },
  {
    title: 'Butterfly Mandala',
    slug: 'butterfly-mandala',
    type: 'featured',
    description: 'A creative mandala inspired by butterfly shapes and patterns.',
    imageUrl: '/images/butterfly mandala.jpeg',
  },

  // ================= 28 STATES =================
  {
    title: 'Kangra Painting',
    slug: 'himachal_pradesh',
    type: 'state',
    stateName: 'Himachal Pradesh',
    region: 'North',
    originPeriod: '18th Century',
    description:
      'Kangra painting is the pictorial art of Kangra, Himachal Pradesh, which patronized the Pahari painting school known for delicate lines and poetic themes.',
    imageUrl: '/images/himachal_pradesh.jpeg',
  },
  {
    title: 'Mud Work',
    slug: 'punjab',
    type: 'state',
    stateName: 'Punjab',
    region: 'North',
    description:
      'Mud work is one of the earliest popular folk art forms of Punjab, traditionally practiced by rural women during festivals like Navaratri, Diwali, and Holi.',
    imageUrl: '/images/punjab.jpeg',
  },
  {
    title: 'Sculpture',
    slug: 'haryana',
    type: 'state',
    stateName: 'Haryana',
    region: 'North',
    description:
      'Sculpture, an artistic form in which hard or plastic materials are worked into three-dimensional art objects, is widely celebrated in Haryana.',
    imageUrl: '/images/haryana.jpeg',
  },
  {
    title: 'Aipan',
    slug: 'uttarakhand',
    type: 'state',
    stateName: 'Uttarakhand',
    region: 'North',
    description:
      'Aipan is a ritualistic folk art native to the Kumaon region of Uttarakhand, drawn on floors and walls to commemorate auspicious occasions and festivals.',
    imageUrl: '/images/uttarakhand.jpeg',
  },
  {
    title: 'Phad Painting',
    slug: 'rajasthan',
    type: 'state',
    stateName: 'Rajasthan',
    region: 'West',
    description:
      'Originating in Rajasthan, Phad is a religious scroll painting depicting folk deities Pabuji or Devnarayan on long cloth using vegetable colours.',
    imageUrl: '/images/rajasthan.jpeg',
  },
  {
    title: 'Sanjhi Painting',
    slug: 'uttar_pradesh',
    type: 'state',
    stateName: 'Uttar Pradesh',
    region: 'North',
    originPeriod: '15th–16th Century',
    description:
      'Sanjhi Painting originated in Vrindavan, Uttar Pradesh, out of the cult of Krishna and evolved into a refined stencil art form practiced in Vaishnava temples.',
    imageUrl: '/images/uttar_pradesh.jpeg',
  },
  {
    title: 'Madhubani',
    slug: 'bihar',
    type: 'state',
    stateName: 'Bihar',
    region: 'East',
    description:
      'Originating in the Mithila region of Bihar, Madhubani paintings feature vibrant mythological themes, Hindu deities, nature motifs, and intricate borders.',
    imageUrl: '/images/bihar.jpeg',
  },
  {
    title: 'Thangka Painting',
    slug: 'sikkim',
    type: 'state',
    stateName: 'Sikkim',
    region: 'Northeast',
    description:
      'A thangka is a Tibetan Buddhist scroll painting on cotton or silk appliqué, depicting Buddhist deities, scenes, or mandalas.',
    imageUrl: '/images/sikki_arunachal pradesh.jpeg',
  },
  {
    title: 'Wood Carving',
    slug: 'meghalaya',
    type: 'state',
    stateName: 'Meghalaya',
    region: 'Northeast',
    description:
      'Meghalaya is well known for cane, bamboo, weaving, and ancient wood carving that flourished across rural communities, especially the Garo Hills.',
    imageUrl: '/images/meghalaya.jpeg',
  },
  {
    title: 'Assamese Scroll Painting',
    slug: 'assam',
    type: 'state',
    stateName: 'Assam',
    region: 'Northeast',
    originPeriod: 'Medieval Period',
    description:
      'Manuscript and scroll painting in Assam grew through the institution of satras, preserving cultural heritage and spreading knowledge across society.',
    imageUrl: '/images/assam.jpeg',
  },
  {
    title: 'Thangka Painting',
    slug: 'arunachal_pradesh',
    type: 'state',
    stateName: 'Arunachal Pradesh',
    region: 'Northeast',
    description:
      'In Tawang, Arunachal Pradesh, Thangka painting on cloth is an important religious medium used to express Buddhist philosophy.',
    imageUrl: '/images/sikki_arunachal pradesh.jpeg',
  },
  {
    title: 'Cloth Painting',
    slug: 'nagaland',
    type: 'state',
    stateName: 'Nagaland',
    region: 'Northeast',
    description:
      'Cloth painting is practiced by the Lotha, Ao, and Rengma tribal communities of Nagaland using distinctive geometric and symbolic patterns.',
    imageUrl: '/images/nagaland.jpeg',
  },
  {
    title: 'Block Painting',
    slug: 'manipur',
    type: 'state',
    stateName: 'Manipur',
    region: 'Northeast',
    description:
      'Block printing and painting is an ancient craft bringing color and intricate motifs to paper and cloth across Manipur.',
    imageUrl: '/images/manipur.jpeg',
  },
  {
    title: 'Textile Painting',
    slug: 'mizoram',
    type: 'state',
    stateName: 'Mizoram',
    region: 'Northeast',
    description:
      'The textiles of Mizoram reflect deep cultural weaving traditions, where Mizo artisans craft vibrant patterned garments passed down through generations.',
    imageUrl: '/images/mizoram.jpeg',
  },
  {
    title: 'Bamboo Work',
    slug: 'tripura',
    type: 'state',
    stateName: 'Tripura',
    region: 'Northeast',
    description:
      'Tripura is renowned for its fine cane and bamboo handicrafts, forming a central pillar of the state’s artistic heritage and rural livelihood.',
    imageUrl: '/images/tripura.jpeg',
  },
  {
    title: 'Kalighat Painting',
    slug: 'west_bengal',
    type: 'state',
    stateName: 'West Bengal',
    region: 'East',
    originPeriod: '19th Century',
    description:
      'Originated near Kalighat in Bengal, this bold brushstroke painting style began with deities and later evolved into sharp social commentary.',
    imageUrl: '/images/westbengal.jpeg',
  },
  {
    title: 'Sohrai and Khovar Painting',
    slug: 'jharkhand',
    type: 'state',
    stateName: 'Jharkhand',
    region: 'East',
    description:
      'Sohrai and Khovar are age-old tribal murals from Jharkhand painted by women using natural clay and charcoal, celebrating forests and wildlife.',
    imageUrl: '/images/jharkhand.jpeg',
  },
  {
    title: 'Pattachitra',
    slug: 'odisha',
    type: 'state',
    stateName: 'Odisha',
    region: 'East',
    originPeriod: '8th Century',
    description:
      'Pattachitra is a cloth-based scroll painting tradition from Odisha inspired by Jagannath and Vaishnava culture with intricate borders.',
    imageUrl: '/images/odisha.jpeg',
  },
  {
    title: 'Godna',
    slug: 'chattisgarh',
    type: 'state',
    stateName: 'Chhattisgarh',
    region: 'Central',
    description:
      'Godna is a traditional tribal body-art and tattooing practice widespread in Chhattisgarh, carrying deep cultural and community significance.',
    imageUrl: '/images/chattisgarh.jpeg',
  },
  {
    title: 'Cheriyal Scroll Painting',
    slug: 'telangana',
    type: 'state',
    stateName: 'Telangana',
    region: 'South',
    description:
      'Cheriyal scrolls from Telangana are stylized comic-like narrative panels painted in primary colors to accompany oral storytelling of epics.',
    imageUrl: '/images/telengana.jpeg',
  },
  {
    title: 'Kalamkari',
    slug: 'andhra_pradesh',
    type: 'state',
    stateName: 'Andhra Pradesh',
    region: 'South',
    description:
      'Kalamkari means pen-art—hand-painted or block-printed cotton fabrics depicting mythological narratives that flourished in Andhra Pradesh.',
    imageUrl: '/images/andhra_pradesh.jpeg',
  },
  {
    title: 'Tanjore Painting',
    slug: 'tamil_nadu',
    type: 'state',
    stateName: 'Tamil Nadu',
    region: 'South',
    originPeriod: '16th Century',
    description:
      'Tanjore paintings from Thanjavur, Tamil Nadu, are famous for rich surfaces, vibrant colors, gold foil embellishments, and wooden plank bases.',
    imageUrl: '/images/tamilnadu.jpeg',
  },
  {
    title: 'Kalamezhuthu',
    slug: 'kerela',
    type: 'state',
    stateName: 'Kerala',
    region: 'South',
    description:
      'Kalamezhuthu is an ancient ritual art of Kerala featuring pictorial representations of deities drawn on temple floors using colored powders.',
    imageUrl: '/images/kerela.jpeg',
  },
  {
    title: 'Pithora Paintings',
    slug: 'gujarat',
    type: 'state',
    stateName: 'Gujarat',
    region: 'West',
    description:
      'Pithora paintings are ritualistic wall murals created by the Rathwa and Bhilala tribes of central Gujarat.',
    imageUrl: '/images/gujarat.jpeg',
  },
  {
    title: 'Gond Art',
    slug: 'madhya_pradesh',
    type: 'state',
    stateName: 'Madhya Pradesh',
    region: 'Central',
    description:
      'Created by the Gondi tribe of Madhya Pradesh, Gond art uses vibrant dots and lines to depict flora, fauna, and a deep connection with nature.',
    imageUrl: '/images/madhya_pradesh.jpeg',
  },
  {
    title: 'Warli Art',
    slug: 'maharashtra',
    type: 'state',
    stateName: 'Maharashtra',
    region: 'West',
    originPeriod: '400+ years old',
    description:
      'Warli is a tribal art form from Maharashtra painted primarily by women using simple geometric shapes to depict nature, harvest, and community life.',
    imageUrl: '/images/maharashtra.jpeg',
  },
  {
    title: 'Folk Painting & Crafts',
    slug: 'goa',
    type: 'state',
    stateName: 'Goa',
    region: 'West',
    description:
      'Goa’s local handicrafts range from wood carving, lacquerware, and terracotta to sea-shell art, bamboo craft, and vibrant folk motifs.',
    imageUrl: '/images/goa.jpeg',
  },
  {
    title: 'Chittara',
    slug: 'karnataka',
    type: 'state',
    stateName: 'Karnataka',
    region: 'South',
    description:
      'Chittaras are intricate wall and floor paintings created by tribal women of Malnad in Karnataka using natural pigments.',
    imageUrl: '/images/karnataka.jpeg',
  },

  // ================= 8 UNION TERRITORIES =================
  {
    title: 'Thangka Painting and Murals',
    slug: 'ladakh',
    type: 'state',
    stateName: 'Ladakh',
    region: 'UT',
    originPeriod: 'Early 20th Century',
    description:
      'The culmination of Tibetan Buddhist art, thangkas in Ladakh are pictorial religious scrolls hand-painted with mineral colors and gold dust.',
    imageUrl: '/images/ladakh.jpeg',
  },
  {
    title: 'Basohli Painting',
    slug: 'jammu_kashmir',
    type: 'state',
    stateName: 'Jammu and Kashmir',
    region: 'UT',
    originPeriod: '17th–18th Century',
    description:
      'Basohli painting is a celebrated miniature school known for vivid evocative colors, bold lines, and expressive facial patterns.',
    imageUrl: '/images/jammu_kashmir.jpeg',
  },
  {
    title: 'Shell Craft',
    slug: 'lakshadweep',
    type: 'state',
    stateName: 'Lakshadweep',
    region: 'UT',
    description:
      'Shell craft in Lakshadweep is the decorative folk art of shaping seashells and coconut shells into jewelry, mosaics, and coastal figurines.',
    imageUrl: '/images/lakshadweep.jpeg',
  },
  {
    title: 'Shell Ornaments',
    slug: 'andaman_nicobar',
    type: 'state',
    stateName: 'Andaman and Nicobar Islands',
    region: 'UT',
    description:
      'Decorative ornaments and jewelry crafted from natural mollusk and conch shells reflecting the island heritage of Andaman and Nicobar.',
    imageUrl: '/images/andaman and nicobar.jpeg',
  },
  {
    title: 'Mughal Miniature & Calligraphy',
    slug: 'delhi',
    type: 'state',
    stateName: 'Delhi',
    region: 'UT',
    description:
      'Delhi has a rich artistic legacy spanning Mughal miniature painting, intricate calligraphy, and contemporary street art galleries.',
    imageUrl: '/images/backgroundcolors.jpeg',
  },
  {
    title: 'Rock Garden & Modernist Art',
    slug: 'chandigarh',
    type: 'state',
    stateName: 'Chandigarh',
    region: 'UT',
    description:
      'Chandigarh blends modernist architecture with folk-inspired upcycled sculpture art, famously embodied by Nek Chand’s Rock Garden.',
    imageUrl: '/images/backgroundcolors.jpeg',
  },
  {
    title: 'Kolam & French-Tamil Murals',
    slug: 'puducherry',
    type: 'state',
    stateName: 'Puducherry',
    region: 'UT',
    description:
      'Puducherry celebrates traditional Tamil Kolam floor art alongside vibrant coastal street murals and handmade pottery traditions.',
    imageUrl: '/images/backgroundcolors.jpeg',
  },
  {
    title: 'Warli & Bamboo Craft',
    slug: 'dnh_daman_diu',
    type: 'state',
    stateName: 'Dadra and Nagar Haveli and Daman and Diu',
    region: 'UT',
    description:
      'This coastal UT blends tribal Warli wall art, delicate bamboo weaving, and traditional tortoise-shell and sea-shell crafts.',
    imageUrl: '/images/backgroundcolors.jpeg',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await ArtForm.deleteMany({});
    await ArtForm.insertMany(artForms);
    console.log(`Seeded ${artForms.length} art forms (6 featured + 28 states + 8 UTs)!`);
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error.message);
    process.exit(1);
  }
};

seedDB();