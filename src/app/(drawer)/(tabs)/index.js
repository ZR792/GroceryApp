import React, { useState, useEffect, useContext } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  StatusBar,
  Platform
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams, useNavigation } from 'expo-router';
import { CartContext } from '../../../context/CartContext';

const { width } = Dimensions.get('window');


const SUB_CATEGORY_STORE = {

  // ─── GROCERY ESSENTIALS ────────────────────────────────────

  'ge1': { // Nashta
    subTabs: ['Cereals & Oats', 'Biscuits & Rusks', 'Jam & Honey'],
    products: [
      { id: 'na1', name: 'Kellogg\'s Corn Flakes Original - 375gm', price: 650, originalPrice: 720, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1494314671902-399b18174975?w=200' },
      { id: 'na2', name: 'Quaker Oats Classic Rolled - 500gm', price: 480, originalPrice: 480, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200' },
      { id: 'na3', name: 'LU Prince Chocolate Biscuits - 126gm', price: 110, originalPrice: 130, discount: '15% off', time: '30 min', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200' },
      { id: 'na4', name: 'Peek Freans Sooper Biscuits - 12 Pack', price: 390, originalPrice: 390, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200' },
      { id: 'na5', name: 'National Honey Jar Pure Sidr - 300gm', price: 420, originalPrice: 500, discount: '16% off', time: '30 min', img: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=200' },
      { id: 'na6', name: 'Mitchell\'s Strawberry Jam - 450gm', price: 280, originalPrice: 280, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1563746098251-d35aef196e83?w=200' },
      { id: 'na7', name: 'Weetabix Whole Grain Biscuits - 430gm', price: 890, originalPrice: 990, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=200' },
      { id: 'na8', name: 'Britannia Marie Gold Biscuits - 250gm', price: 150, originalPrice: 150, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200' },
      { id: 'na9', name: 'Nestle Milo Breakfast Cereal - 330gm', price: 560, originalPrice: 620, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1571167530149-c1105da4c2c5?w=200' },
      { id: 'na10', name: 'Nutella Hazelnut Spread Mini Jar - 200gm', price: 850, originalPrice: 850, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
    ]
  },

  'ge2': { // Masaalay
    subTabs: ['Recipe Mixes', 'Spices & Condiments', 'Salt'],
    products: [
      { id: 'm1', name: 'National Fish Masala - 80gm', price: 910, originalPrice: 910, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200' },
      { id: 'm2', name: 'Shan Bombay Biryani Mix - 60gm', price: 1200, originalPrice: 1350, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200' },
      { id: 'm3', name: 'Shan Bombay Biryani Mix - 120gm', price: 1500, originalPrice: 1800, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200' },
      { id: 'm4', name: 'National Korma Recipe Mix - 45gm', price: 160, originalPrice: 160, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1567529692333-de9fd6772897?w=200' },
      { id: 'm5', name: 'Shan Chat Masala Premium - 100gm', price: 210, originalPrice: 240, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=200' },
      { id: 'm6', name: 'National Red Chilli Powder - 200gm', price: 420, originalPrice: 420, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1526364689396-7c1b6f55de36?w=200' },
      { id: 'm7', name: 'Shan Turmeric Powder Bottle - 200gm', price: 380, originalPrice: 380, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=200' },
      { id: 'm8', name: 'National Kasuri Methi Premium Pack', price: 140, originalPrice: 175, discount: '20% off', time: '30 min', img: 'https://images.unsplash.com/photo-1599909533731-8f751a0afd16?w=200' },
      { id: 'm9', name: 'Pure Premium Black Pepper Powder', price: 290, originalPrice: 290, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=200' },
      { id: 'm10', name: 'Shan Iodized Table Salt Shaker - 800gm', price: 95, originalPrice: 95, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=200' },
    ]
  },

  'ge3': { // Ketchups, Sauces & Spreads
    subTabs: ['Ketchup & Chilli', 'Mayonnaise', 'Spreads'],
    products: [
      { id: 'ks1', name: 'National Ketchup Premium Squeeze - 800gm', price: 340, originalPrice: 380, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200' },
      { id: 'ks2', name: 'Knorr Chilli Garlic Sauce - 300gm', price: 230, originalPrice: 230, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=200' },
      { id: 'ks3', name: 'Mitchell\'s Tomato Ketchup Bottle - 1kg', price: 450, originalPrice: 520, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200' },
      { id: 'ks4', name: 'Heinz Tomato Ketchup Imported - 570gm', price: 920, originalPrice: 920, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=200' },
      { id: 'ks5', name: 'Knorr Mayonnaise Classic Jar - 500gm', price: 370, originalPrice: 420, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1612392061787-2b3b5e2d4b5e?w=200' },
      { id: 'ks6', name: 'Hellmann\'s Real Mayonnaise - 400gm', price: 780, originalPrice: 780, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=200' },
      { id: 'ks7', name: 'Peanut Butter Crunchy Jar - 340gm', price: 550, originalPrice: 650, discount: '15% off', time: '30 min', img: 'https://images.unsplash.com/photo-1567428485548-c499e4931e9a?w=200' },
      { id: 'ks8', name: 'Nutella Chocolate Hazelnut - 350gm', price: 980, originalPrice: 980, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
      { id: 'ks9', name: 'Sriracha Hot Chilli Sauce - 435ml', price: 650, originalPrice: 700, discount: '7% off', time: '30 min', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=200' },
      { id: 'ks10', name: 'Tabasco Original Red Pepper Sauce', price: 480, originalPrice: 480, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1518778578993-ec3579fee39f?w=200' },
    ]
  },

  'ge4': { // Noodles & Canned Food
    subTabs: ['Instant Noodles', 'Canned Goods', 'Pasta'],
    products: [
      { id: 'nc1', name: 'Maggi 2 Minute Noodles - 12 Pack', price: 480, originalPrice: 540, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=200' },
      { id: 'nc2', name: 'Knorr Noodles Chicken Flavour - 6 Pack', price: 360, originalPrice: 360, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=200' },
      { id: 'nc3', name: 'Indomie Mi Goreng Noodles - 5 Pack', price: 420, originalPrice: 490, discount: '14% off', time: '30 min', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=200' },
      { id: 'nc4', name: 'Heinz Baked Beans Original - 415gm', price: 380, originalPrice: 380, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=200' },
      { id: 'nc5', name: 'Del Monte Corn Whole Kernel - 400gm', price: 290, originalPrice: 320, discount: '9% off', time: '30 min', img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200' },
      { id: 'nc6', name: 'Spaghetti No. 5 Pasta - 500gm', price: 220, originalPrice: 220, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200' },
      { id: 'nc7', name: 'Penne Rigate Pasta Premium - 500gm', price: 260, originalPrice: 300, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200' },
      { id: 'nc8', name: 'Ramen Tonkotsu Broth Noodles - 130gm', price: 350, originalPrice: 350, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200' },
      { id: 'nc9', name: 'Tuna in Spring Water Can - 185gm', price: 450, originalPrice: 520, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=200' },
      { id: 'nc10', name: 'Campbell\'s Tomato Soup Can - 305gm', price: 380, originalPrice: 380, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200' },
    ]
  },

  'ge5': { // Milk, Cheese & Yogurt
    subTabs: ['Milk', 'Yogurt', 'Cheese'],
    products: [
      { id: 'my1', name: 'Olpers Full Cream Milk - 1 Litre', price: 165, originalPrice: 175, discount: '6% off', time: '25 min', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
      { id: 'my2', name: 'Nestle Everyday Milk Liquid - 1.5L', price: 240, originalPrice: 240, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200' },
      { id: 'my3', name: 'Tarang Whitener Tea Milk - 1kg', price: 580, originalPrice: 640, discount: '9% off', time: '25 min', img: 'https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=200' },
      { id: 'my4', name: 'Olpers Plain Yogurt Fresh - 450gm', price: 145, originalPrice: 145, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200' },
      { id: 'my5', name: 'Yoplait Strawberry Fruit Yogurt - 125gm', price: 120, originalPrice: 140, discount: '14% off', time: '25 min', img: 'https://images.unsplash.com/photo-1571212515416-fca988083b0c?w=200' },
      { id: 'my6', name: 'Adams Raita Dahi Full Fat - 1kg', price: 280, originalPrice: 280, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200' },
      { id: 'my7', name: 'Kraft Cheddar Cheese Block - 500gm', price: 850, originalPrice: 960, discount: '11% off', time: '25 min', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200' },
      { id: 'my8', name: 'President Processed Cheese Slices - 10pc', price: 480, originalPrice: 480, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=200' },
      { id: 'my9', name: 'Philadelphia Cream Cheese Tub - 200gm', price: 650, originalPrice: 720, discount: '10% off', time: '25 min', img: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=200' },
      { id: 'my10', name: 'Lactaid Lactose Free Milk - 946ml', price: 720, originalPrice: 720, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
    ]
  },

  'ge6': { // Oil & Ghee
    subTabs: ['Cooking Oil', 'Ghee', 'Olive Oil'],
    products: [
      { id: 'og1', name: 'Sufi Sunflower Cooking Oil - 5 Litre', price: 2450, originalPrice: 2700, discount: '9% off', time: '30 min', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
      { id: 'og2', name: 'Soya Supreme Cooking Oil - 3 Litre', price: 1450, originalPrice: 1450, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=200' },
      { id: 'og3', name: 'Canola Vita Cooking Oil - 1 Litre', price: 550, originalPrice: 620, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
      { id: 'og4', name: 'Dalda Vanaspati Ghee Tin - 1kg', price: 850, originalPrice: 850, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200' },
      { id: 'og5', name: 'Habib Pure Butter Ghee - 1kg', price: 980, originalPrice: 1100, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1605200793805-a2be2a3d6d7a?w=200' },
      { id: 'og6', name: 'Zaiqa Desi Ghee Premium Tin - 2kg', price: 1900, originalPrice: 1900, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200' },
      { id: 'og7', name: 'Borges Olive Oil Extra Virgin - 500ml', price: 1650, originalPrice: 1850, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
      { id: 'og8', name: 'Figaro Pure Olive Oil - 1 Litre', price: 2200, originalPrice: 2200, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
      { id: 'og9', name: 'Pomace Olive Oil Premium - 750ml', price: 1350, originalPrice: 1500, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
      { id: 'og10', name: 'Coconut Oil Cold Pressed Organic - 500ml', price: 780, originalPrice: 780, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200' },
    ]
  },

  'ge7': { // Atta, Daal, Chaawal
    subTabs: ['Flour & Atta', 'Daal & Pulses', 'Rice'],
    products: [
      { id: 'adc1', name: 'Sunridge Chakki Atta - 10kg', price: 1350, originalPrice: 1500, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200' },
      { id: 'adc2', name: 'Bake Parlor Super Atta - 5kg', price: 720, originalPrice: 720, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200' },
      { id: 'adc3', name: 'National Maida All Purpose Flour - 1kg', price: 150, originalPrice: 170, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200' },
      { id: 'adc4', name: 'Daal Masoor Red Lentils Premium - 1kg', price: 380, originalPrice: 380, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200' },
      { id: 'adc5', name: 'Daal Chana Whole Split - 1kg', price: 320, originalPrice: 360, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200' },
      { id: 'adc6', name: 'Moong Daal Dhuli Washed - 1kg', price: 420, originalPrice: 420, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200' },
      { id: 'adc7', name: 'Basmati Rice Super Kernel - 5kg', price: 1650, originalPrice: 1900, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=200' },
      { id: 'adc8', name: 'Guard Rice Sela Long Grain - 5kg', price: 1200, originalPrice: 1200, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=200' },
      { id: 'adc9', name: 'Khaalis Desi Ghee Wheat Atta - 10kg', price: 1800, originalPrice: 2000, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200' },
      { id: 'adc10', name: 'Daal Mash Urad White Washed - 1kg', price: 480, originalPrice: 480, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200' },
    ]
  },

  'ge8': { // Tea, Coffee & Sugar
    subTabs: ['Tea', 'Coffee', 'Sugar'],
    products: [
      { id: 'tcs1', name: 'Lipton Yellow Label Tea - 190gm', price: 680, originalPrice: 750, discount: '9% off', time: '30 min', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200' },
      { id: 'tcs2', name: 'Tapal Danedar Tea Pouch - 475gm', price: 980, originalPrice: 980, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200' },
      { id: 'tcs3', name: 'Vital Tea Strong Blend - 250gm', price: 520, originalPrice: 600, discount: '13% off', time: '30 min', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200' },
      { id: 'tcs4', name: 'Nescafe Classic Instant Coffee - 100gm', price: 1250, originalPrice: 1250, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200' },
      { id: 'tcs5', name: 'Nescafe Gold Premium Blend - 200gm', price: 2400, originalPrice: 2700, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=200' },
      { id: 'tcs6', name: 'Davidoff Rich Aroma Coffee - 100gm', price: 1850, originalPrice: 1850, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200' },
      { id: 'tcs7', name: 'Refined White Sugar Bag - 1kg', price: 160, originalPrice: 180, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
      { id: 'tcs8', name: 'Brown Demerara Sugar Premium - 500gm', price: 280, originalPrice: 280, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
      { id: 'tcs9', name: 'Green Tea Jasmine Herbal Bags - 25pcs', price: 350, originalPrice: 390, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200' },
      { id: 'tcs10', name: 'Tetley Green Tea Mint Bags - 25pcs', price: 320, originalPrice: 320, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200' },
    ]
  },

  'ge9': { // Daily Needs
    subTabs: ['Cleaning', 'Personal Care', 'Tissues & Paper'],
    products: [
      { id: 'dn1', name: 'Surf Excel Detergent Powder - 1kg', price: 420, originalPrice: 470, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=200' },
      { id: 'dn2', name: 'Ariel Automatic Liquid - 900ml', price: 780, originalPrice: 780, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?w=200' },
      { id: 'dn3', name: 'Safeguard Pure White Soap - 3 Pack', price: 350, originalPrice: 400, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=200' },
      { id: 'dn4', name: 'Head & Shoulders Anti Dandruff - 400ml', price: 680, originalPrice: 680, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?w=200' },
      { id: 'dn5', name: 'Lifebuoy Handwash Pump Bottle - 250ml', price: 280, originalPrice: 320, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200' },
      { id: 'dn6', name: 'Colgate Total Whitening Toothpaste - 150gm', price: 380, originalPrice: 380, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=200' },
      { id: 'dn7', name: 'Rose Petal Facial Tissues Box - 150pcs', price: 180, originalPrice: 210, discount: '14% off', time: '30 min', img: 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?w=200' },
      { id: 'dn8', name: 'Kitchen Paper Towel Roll - 2 Pack', price: 240, originalPrice: 240, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=200' },
      { id: 'dn9', name: 'Scotch Brite Scrub Pads - 3 Pack', price: 160, originalPrice: 190, discount: '16% off', time: '30 min', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=200' },
      { id: 'dn10', name: 'Flash Toilet Cleaner Liquid - 750ml', price: 350, originalPrice: 350, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200' },
    ]
  },

  // ─── MOST POPULAR ──────────────────────────────────────────

  'mp1': { // Chicken, Fish & Meat
    subTabs: ['Chicken', 'Fish & Seafood', 'Mutton & Beef'],
    products: [
      { id: 'cfm1', name: 'K&N\'s Chicken Broast Fillets - 500gm', price: 680, originalPrice: 750, discount: '9% off', time: '25 min', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d11d36?w=200' },
      { id: 'cfm2', name: 'K&N\'s Chicken Nuggets - 750gm', price: 850, originalPrice: 850, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200' },
      { id: 'cfm3', name: 'Khaas Food Chicken Mince Fresh - 500gm', price: 450, originalPrice: 500, discount: '10% off', time: '25 min', img: 'https://images.unsplash.com/photo-1588347818036-c31623d8afd8?w=200' },
      { id: 'cfm4', name: 'Fresh Farm Chicken Whole - 1kg', price: 520, originalPrice: 520, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=200' },
      { id: 'cfm5', name: 'Ocean Fresh Pomfret Fish - 500gm', price: 880, originalPrice: 980, discount: '10% off', time: '25 min', img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200' },
      { id: 'cfm6', name: 'Tiger Prawns Large Peeled - 500gm', price: 1200, originalPrice: 1200, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=200' },
      { id: 'cfm7', name: 'Mutton Boneless Curry Cut - 500gm', price: 1450, originalPrice: 1600, discount: '9% off', time: '25 min', img: 'https://images.unsplash.com/photo-1588347818036-c31623d8afd8?w=200' },
      { id: 'cfm8', name: 'Beef Mince Qeema Premium - 500gm', price: 780, originalPrice: 780, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1588347818036-c31623d8afd8?w=200' },
      { id: 'cfm9', name: 'Frozen Squid Rings Crispy - 400gm', price: 650, originalPrice: 720, discount: '10% off', time: '25 min', img: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=200' },
      { id: 'cfm10', name: 'K&N\'s Chicken Burger Patties - 6pcs', price: 780, originalPrice: 780, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200' },
    ]
  },

  'mp2': { // Ice Cream
    subTabs: ['Family Packs', 'Cups & Cones', 'Bars & Sticks'],
    products: [
      { id: 'ic1', name: 'Wall\'s Kulfa Premium Delight - 1 Litre', price: 680, originalPrice: 750, discount: '10% off', time: '25 min', img: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?w=200' },
      { id: 'ic2', name: 'Magnum Classic Chocolate Bar', price: 350, originalPrice: 350, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200' },
      { id: 'ic3', name: 'Cornetto Classico Chocolate Cone', price: 220, originalPrice: 220, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200' },
      { id: 'ic4', name: 'Wall\'s Jet Sport Fruit Ice Lolly', price: 90, originalPrice: 90, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1514508985285-6e571e4da0cb?w=200' },
      { id: 'ic5', name: 'Omore Vanilla Tub Family Pack - 1.5L', price: 850, originalPrice: 999, discount: '15% off', time: '25 min', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200' },
      { id: 'ic6', name: 'Oreo Ice Cream Sandwich - 4 Pack', price: 280, originalPrice: 320, discount: '12% off', time: '25 min', img: 'https://images.unsplash.com/photo-1511381939415-e44676c71699?w=200' },
      { id: 'ic7', name: 'Wall\'s Strawberry Swirl Tub - 1L', price: 650, originalPrice: 700, discount: '7% off', time: '25 min', img: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?w=200' },
      { id: 'ic8', name: 'Mango Alphonso Pure Fruit Bar', price: 150, originalPrice: 180, discount: '16% off', time: '25 min', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200' },
      { id: 'ic9', name: 'Omore Chocolate Chip Supreme Bucket', price: 900, originalPrice: 900, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200' },
      { id: 'ic10', name: 'Lotus Biscoff Caramel Ice Cream Stick', price: 390, originalPrice: 390, discount: null, time: '25 min', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200' },
    ]
  },

  'mp3': { // Chocolates & Desserts
    subTabs: ['Chocolate Bars', 'Candies & Gums', 'Desserts'],
    products: [
      { id: 'cd1', name: 'Cadbury Dairy Milk Silk - 160gm', price: 650, originalPrice: 720, discount: '10% off', time: '30 min', img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
      { id: 'cd2', name: 'KitKat Chunky Chocolate Bar - 40gm', price: 180, originalPrice: 180, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1575377427642-087cf684ad4d?w=200' },
      { id: 'cd3', name: 'Snickers Peanut Caramel Bar - 50gm', price: 220, originalPrice: 250, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1546541507-5c1c7dedf42e?w=200' },
      { id: 'cd4', name: 'Ferrero Rocher Praline Box - 16pcs', price: 1850, originalPrice: 1850, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1511381939415-e44676c71699?w=200' },
      { id: 'cd5', name: 'Toblerone Swiss Milk Chocolate - 100gm', price: 680, originalPrice: 750, discount: '9% off', time: '30 min', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200' },
      { id: 'cd6', name: 'Skittles Fruit Candy - 61gm', price: 190, originalPrice: 190, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
      { id: 'cd7', name: 'Haribo Gold Bears Gummies - 200gm', price: 420, originalPrice: 480, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=200' },
      { id: 'cd8', name: 'Oreo Original Chocolate Cookies - 154gm', price: 280, originalPrice: 280, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=200' },
      { id: 'cd9', name: 'Bounty Coconut Chocolate Bar - 57gm', price: 280, originalPrice: 320, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1546541507-5c1c7dedf42e?w=200' },
      { id: 'cd10', name: 'After Eight Mint Chocolate Box - 200gm', price: 980, originalPrice: 980, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
    ]
  },

  'mp4': { // Krave Bakery
    subTabs: ['Breads & Buns', 'Cakes & Muffins', 'Croissants'],
    products: [
      { id: 'kb1', name: 'Krave Signature Sourdough Loaf', price: 480, originalPrice: 540, discount: '11% off', time: '20 min', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
      { id: 'kb2', name: 'Krave Multigrain Sandwich Bread', price: 320, originalPrice: 320, discount: null, time: '20 min', img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=200' },
      { id: 'kb3', name: 'Krave Brioche Burger Buns - 6pcs', price: 380, originalPrice: 420, discount: '10% off', time: '20 min', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200' },
      { id: 'kb4', name: 'Krave Chocolate Lava Cake', price: 350, originalPrice: 350, discount: null, time: '20 min', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200' },
      { id: 'kb5', name: 'Krave Red Velvet Cupcakes - 4pcs', price: 520, originalPrice: 600, discount: '13% off', time: '20 min', img: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=200' },
      { id: 'kb6', name: 'Krave Blueberry Muffins - 2pcs', price: 290, originalPrice: 290, discount: null, time: '20 min', img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=200' },
      { id: 'kb7', name: 'Krave Butter Croissant Fresh', price: 180, originalPrice: 210, discount: '14% off', time: '20 min', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200' },
      { id: 'kb8', name: 'Krave Almond Croissant Premium', price: 280, originalPrice: 280, discount: null, time: '20 min', img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=200' },
      { id: 'kb9', name: 'Krave Cinnamon Roll Glazed', price: 240, originalPrice: 270, discount: '11% off', time: '20 min', img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=200' },
      { id: 'kb10', name: 'Krave Cheesecake Slice Creamy', price: 420, originalPrice: 420, discount: null, time: '20 min', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200' },
    ]
  },

  'mp5': { // Pan Ka Khokha
    subTabs: ['Pan & Mitha', 'Cigarettes', 'Supari & More'],
    products: [
      { id: 'pk1', name: 'Meetha Paan Classic Betel Leaf', price: 40, originalPrice: 40, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200' },
      { id: 'pk2', name: 'Sada Paan Plain Fresh', price: 30, originalPrice: 30, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200' },
      { id: 'pk3', name: 'Gold Flake Classic Cigarettes - 20s', price: 360, originalPrice: 400, discount: '10% off', time: '15 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
      { id: 'pk4', name: 'Capstan Blue Filter Cigarettes - 20s', price: 290, originalPrice: 290, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
      { id: 'pk5', name: 'Shamrock Khaini Premium Tobacco', price: 60, originalPrice: 70, discount: '14% off', time: '15 min', img: 'https://images.unsplash.com/photo-1599909533731-8f751a0afd16?w=200' },
      { id: 'pk6', name: 'Mentos Fresh Mint Candy - Roll', price: 50, originalPrice: 50, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=200' },
      { id: 'pk7', name: 'Supari Mix Classic Blend - 50gm', price: 80, originalPrice: 90, discount: '11% off', time: '15 min', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200' },
      { id: 'pk8', name: 'Banarasi Zarda Tobacco - 50gm', price: 120, originalPrice: 120, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1599909533731-8f751a0afd16?w=200' },
      { id: 'pk9', name: 'Chaalia Areca Nut Premium Pack', price: 95, originalPrice: 110, discount: '13% off', time: '15 min', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200' },
      { id: 'pk10', name: 'Kaju Katli Sweet Mithai - 250gm', price: 380, originalPrice: 380, discount: null, time: '15 min', img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200' },
    ]
  },

  'mp6': { // Better for You Snacks
    subTabs: ['Nuts & Seeds', 'Protein Bars', 'Rice Cakes'],
    products: [
      { id: 'bs1', name: 'Almonds Raw California Premium - 200gm', price: 780, originalPrice: 880, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200' },
      { id: 'bs2', name: 'Mixed Nuts Trail Snack Pack - 150gm', price: 520, originalPrice: 520, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200' },
      { id: 'bs3', name: 'Walnut Halves Premium Shelled - 200gm', price: 920, originalPrice: 1050, discount: '12% off', time: '30 min', img: 'https://images.unsplash.com/photo-1563412580-1f3d2c18f723?w=200' },
      { id: 'bs4', name: 'Quest Protein Bar Chocolate Chunk', price: 650, originalPrice: 650, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1546541507-5c1c7dedf42e?w=200' },
      { id: 'bs5', name: 'Kind Bar Dark Chocolate & Nuts', price: 580, originalPrice: 650, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1543158181-e6f9f6712055?w=200' },
      { id: 'bs6', name: 'Chia Seeds Organic Super Food - 200gm', price: 480, originalPrice: 480, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1612200400584-efca9bf23c6e?w=200' },
      { id: 'bs7', name: 'Rice Cakes Salted Lightly Crispy - 130gm', price: 320, originalPrice: 360, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=200' },
      { id: 'bs8', name: 'Sunflower Seeds Roasted Salted - 200gm', price: 220, originalPrice: 220, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200' },
      { id: 'bs9', name: 'Pumpkin Seeds Green Raw - 150gm', price: 390, originalPrice: 440, discount: '11% off', time: '30 min', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200' },
      { id: 'bs10', name: 'Cashew Nuts Whole Jumbo Grade - 200gm', price: 980, originalPrice: 980, discount: null, time: '30 min', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200' },
    ]
  },
};


const HOME_DATA_STORE = {
  promotions: [
    { 
      id: 'b1', 
      title: 'Flash Deal', 
      tag: 'Rs.58', 
      desc: 'Fresh Plain Yogurt', 
      img: require('../../../../assets/images/olpers.png')
    },
    { 
      id: 'b2', 
      title: 'Fruits & Vegetables', 
      tag: 'FLAT 20%', 
      desc: 'Fresh Produce', 
      img: require('../../../../assets/images/fruits.png')
    },
    { 
      id: 'b3', 
      title: 'Lowest Prices', 
      tag: 'MEGA', 
      desc: 'Guaranteed Savings', 
      img: require('../../../../assets/images/price.png')
    }
  ],
  mostPopular: [
    { id: 'mp1', name: 'Chicken, Fish & Meat', img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=200' },
    { id: 'mp2', name: 'Ice Cream', img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200' },
    { id: 'mp3', name: 'Chocolates & Desserts', img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200' },
    { id: 'mp4', name: 'Krave Bakery', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
    { id: 'mp5', name: 'Pan Ka Khokha', img: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=200' },
    { id: 'mp6', name: 'Better for You Snacks', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200' }
  ],
  groceryEssentials: [
    { id: 'ge1', name: 'Nashta', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=200' },
    { id: 'ge2', name: 'Masaalay', img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200' },
    { id: 'ge3', name: 'Ketchups, Sauces & Spreads', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200' },
    { id: 'ge4', name: 'Noodles & Canned Food', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=200' },
    { id: 'ge5', name: 'Milk, Cheese & Yogurt', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
    { id: 'ge6', name: 'Oil & Ghee', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
    { id: 'ge7', name: 'Atta, Daal, Chaawal', img: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=200' },
    { id: 'ge8', name: 'Tea, Coffee & Sugar', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200' },
    { id: 'ge9', name: 'Daily Needs', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=200' }
  ]
};

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const navigation = useNavigation();
  
  const [currentAddress, setCurrentAddress] = useState("Ilyas Manzil floor 01, clifton teen talwar...");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null); 
  const [selectedSubTab, setSelectedSubTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const { cart, updateQuantity } = useContext(CartContext);

  // Flatten all products for search
  const allProducts = React.useMemo(() => {
    return Object.entries(SUB_CATEGORY_STORE).flatMap(([catId, cat]) =>
      cat.products.map(p => ({ ...p, categoryId: catId }))
    );
  }, []);

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim().length < 2) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    const q = text.toLowerCase();
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.price.toString().includes(q)
    ).slice(0, 20);
    setSearchResults(results);
  };

  useEffect(() => {
    if (params.finalAddress) {
      setCurrentAddress(params.finalAddress);
    }
  }, [params.finalAddress]);


  const totalItems = Object.values(cart).reduce((sum, item) => sum + (item.qty || 0), 0);
  const totalPrice = Object.values(cart).reduce((sum, item) => sum + (item.price * (item.qty || 0)), 0);

  const freeDeliveryThreshold = 1000;
  const remainingForFreeDelivery = freeDeliveryThreshold - totalPrice;

  // Split products evenly across sub-tabs
  const getSubTabProducts = (categoryData, tabIdx) => {
    const total = categoryData.products.length;
    const tabs = categoryData.subTabs.length;
    const perTab = Math.ceil(total / tabs);
    const start = tabIdx * perTab;
    return categoryData.products.slice(start, start + perTab);
  };

  // ── SEARCH RESULTS SCREEN ────────────────────────────────────────────
  if (isSearching) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
        <View style={styles.premiumHeader}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity onPress={() => { setIsSearching(false); setSearchQuery(''); }} style={styles.iconActionBtn}>
              <MaterialCommunityIcons name="arrow-left" size={26} color="#000" />
            </TouchableOpacity>
            <View style={[styles.searchContainer, { flex: 1, marginTop: 0, marginLeft: 8 }]}>
              <MaterialCommunityIcons name="magnify" size={22} color="#777" style={styles.searchIcon} />
              <TextInput
                placeholder="Search groceries..."
                placeholderTextColor="#777"
                style={styles.searchInputField}
                value={searchQuery}
                onChangeText={handleSearch}
                autoFocus
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => { setSearchQuery(''); setSearchResults([]); }}>
                  <MaterialCommunityIcons name="close-circle" size={20} color="#999" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
          {searchResults.length === 0 ? (
            <View style={{ alignItems: 'center', paddingTop: 60 }}>
              <MaterialCommunityIcons name="magnify-close" size={64} color="#CCC" />
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#888', marginTop: 12 }}>No results for "{searchQuery}"</Text>
            </View>
          ) : (
            <>
              <Text style={styles.sectionHeadingTitle}>{searchResults.length} results for "{searchQuery}"</Text>
              {searchResults.map((product) => {
                const itemQuantity = cart[product.id]?.qty || 0;
                return (
                  <View key={product.id} style={styles.productListItemCardRow}>
                    {product.discount && (
                      <View style={styles.itemDiscountBadgeFrame}>
                        <Text style={styles.itemDiscountBadgeText}>{product.discount}</Text>
                      </View>
                    )}
                    <Image source={{ uri: product.img }} style={styles.productThumbnailAsset} />
                    <View style={styles.productMetaInformationBlock}>
                      <Text style={styles.productTitleStringText} numberOfLines={2}>{product.name}</Text>
                      <View style={styles.deliveryETAContainerRow}>
                        <MaterialCommunityIcons name="clock-outline" size={13} color="#2980B9" />
                        <Text style={styles.deliveryETALabelText}>{product.time}</Text>
                      </View>
                      <View style={styles.pricingStructureContainerRow}>
                        <Text style={styles.activePriceCurrencyText}>Rs </Text>
                        <Text style={styles.activePriceValueText}>{product.price}</Text>
                        {product.originalPrice !== product.price && (
                          <Text style={styles.slashedOriginalPriceText}>Rs {product.originalPrice}</Text>
                        )}
                      </View>
                    </View>
                    <View style={styles.actionButtonPlacementAnchor}>
                      {itemQuantity === 0 ? (
                        <TouchableOpacity style={styles.nativeCirclePlusButton} onPress={() => updateQuantity(product, 1)} activeOpacity={0.8}>
                          <MaterialCommunityIcons name="plus" size={22} color="#000" />
                        </TouchableOpacity>
                      ) : (
                        <View style={styles.expandedQuantityCounterCapsule}>
                          <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(product, -1)}>
                            <MaterialCommunityIcons name="minus" size={16} color="#000" />
                          </TouchableOpacity>
                          <Text style={styles.counterValueDisplayNumber}>{itemQuantity}</Text>
                          <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(product, 1)}>
                            <MaterialCommunityIcons name="plus" size={16} color="#000" />
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  </View>
                );
              })}
            </>
          )}
        </ScrollView>
        {totalItems > 0 && (
          <View style={styles.floatingBasketWrapperPanel}>
            <TouchableOpacity style={styles.primaryBasketActionButton} onPress={() => router.push('/cart')} activeOpacity={0.9}>
              <View style={styles.basketBadgeItemCountCircle}>
                <Text style={styles.basketBadgeCountText}>{totalItems}</Text>
              </View>
              <Text style={styles.basketMainActionTextTitle}>View Cart</Text>
              <Text style={styles.basketTotalAggregatedPriceValue}>Rs {totalPrice}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  if (selectedCategoryId && SUB_CATEGORY_STORE[selectedCategoryId]) {
    const categoryData = SUB_CATEGORY_STORE[selectedCategoryId];
    const currentCategoryName = [...HOME_DATA_STORE.mostPopular, ...HOME_DATA_STORE.groceryEssentials]
      .find(c => c.id === selectedCategoryId)?.name || 'Items';
    const categoryIcon = [...HOME_DATA_STORE.mostPopular, ...HOME_DATA_STORE.groceryEssentials]
      .find(c => c.id === selectedCategoryId)?.img;

    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
        
        <View style={styles.subCategoryHeader}>
          <TouchableOpacity onPress={() => { setSelectedCategoryId(null); setSelectedSubTab(0); }} style={styles.backButtonFrame}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.subCategoryHeaderTitle}>{currentCategoryName}</Text>
          <TouchableOpacity style={styles.rightSearchActionButton}>
            <MaterialCommunityIcons name="magnify" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.splitContentFrame}>
          {/* LEFT SIDEBAR */}
          <View style={styles.leftVerticalNavigationShelf}>
            {categoryData.subTabs.map((tab, idx) => {
              // Each sub-tab shows image of its first matching product
              const subTabProducts = getSubTabProducts(categoryData, idx);
              const tabImg = subTabProducts[0]?.img || categoryIcon;
              return (
                <TouchableOpacity 
                  key={idx} 
                  style={[styles.verticalTabItemButton, selectedSubTab === idx && styles.verticalTabItemActive]}
                  onPress={() => setSelectedSubTab(idx)}
                >
                  <View style={[styles.miniIndicatorBar, selectedSubTab === idx && styles.miniIndicatorBarActive]} />
                  <Image source={{ uri: tabImg }} style={styles.verticalTabIconMock} />
                  <Text style={[styles.verticalTabText, selectedSubTab === idx && styles.verticalTabTextActive]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* RIGHT PRODUCT LISTING */}
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={[styles.rightProductListingContainer, totalItems > 0 && { paddingBottom: 160 }]}
          >
            <Text style={styles.subSectionTitleHeading}>{categoryData.subTabs[selectedSubTab]}</Text>
            
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&width=600' }} 
              style={styles.innerCategoryPromoStrip} 
            />

            {getSubTabProducts(categoryData, selectedSubTab).map((product) => {
              const itemQuantity = cart[product.id]?.qty || 0;
              return (
                <View key={product.id} style={styles.productListItemCardRow}>
                  {product.discount && (
                    <View style={styles.itemDiscountBadgeFrame}>
                      <Text style={styles.itemDiscountBadgeText}>{product.discount}</Text>
                    </View>
                  )}
                  
                  <Image source={{ uri: product.img }} style={styles.productThumbnailAsset} />
                  
                  <View style={styles.productMetaInformationBlock}>
                    <Text style={styles.productTitleStringText} numberOfLines={2}>{product.name}</Text>
                    
                    <View style={styles.deliveryETAContainerRow}>
                      <MaterialCommunityIcons name="clock-outline" size={13} color="#2980B9" />
                      <Text style={styles.deliveryETALabelText}>{product.time}</Text>
                    </View>
                    
                    <View style={styles.pricingStructureContainerRow}>
                      <Text style={styles.activePriceCurrencyText}>Rs </Text>
                      <Text style={styles.activePriceValueText}>{product.price}</Text>
                      {product.originalPrice !== product.price && (
                        <Text style={styles.slashedOriginalPriceText}>Rs {product.originalPrice}</Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.actionButtonPlacementAnchor}>
                    {itemQuantity === 0 ? (
                      <TouchableOpacity 
                        style={styles.nativeCirclePlusButton} 
                        // Product pass karein
                        onPress={() => updateQuantity(product, 1)}
                        activeOpacity={0.8}
                      >
                        <MaterialCommunityIcons name="plus" size={22} color="#000" />
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.expandedQuantityCounterCapsule}>
                        <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(product, -1)}>
                          <MaterialCommunityIcons name="minus" size={16} color="#000" />
                        </TouchableOpacity>
                        <Text style={styles.counterValueDisplayNumber}>{itemQuantity}</Text>
                        <TouchableOpacity style={styles.counterMathActionBtn} onPress={() => updateQuantity(product, 1)}>
                          <MaterialCommunityIcons name="plus" size={16} color="#000" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* FLOATING CART BAR */}
        {totalItems > 0 && (
          <View style={styles.floatingBasketWrapperPanel}>
            {remainingForFreeDelivery > 0 ? (
              <View style={styles.deliveryStatusRowMessage}>
                <MaterialCommunityIcons name="progress-clock" size={18} color="#FFCE00" />
                <Text style={styles.deliveryStatusLabelSubtext}>
                  Rs {remainingForFreeDelivery} remaining to avail <Text style={{fontWeight: '900'}}>FREE DELIVERY!</Text>
                </Text>
              </View>
            ) : (
              <View style={styles.deliveryStatusRowMessage}>
                <MaterialCommunityIcons name="check-circle" size={18} color="#2ECC71" />
                <Text style={[styles.deliveryStatusLabelSubtext, {color: '#2ECC71'}]}>Your order qualifies for Free Delivery!</Text>
              </View>
            )}

            <TouchableOpacity 
              style={styles.primaryBasketActionButton}
              onPress={() => router.push('/cart')} 
              activeOpacity={0.9}
            >
              <View style={styles.basketBadgeItemCountCircle}>
                <Text style={styles.basketBadgeCountText}>{totalItems}</Text>
              </View>
              <Text style={styles.basketMainActionTextTitle}>View Cart</Text>
              <Text style={styles.basketTotalAggregatedPriceValue}>Rs {totalPrice}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  // ─── HOME VIEW ──────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      
      <View style={styles.premiumHeader}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.iconActionBtn}>
            <MaterialCommunityIcons name="menu" size={26} color="#000" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.locationContainer} onPress={() => router.push('/location/map')}>
            <Text style={styles.locationTitle}>Your location</Text>
            <View style={styles.addressInlineRow}>
              <Text numberOfLines={1} style={styles.addressLabelText}>{currentAddress}</Text>
              <MaterialCommunityIcons name="chevron-down" size={20} color="#000" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={22} color="#777" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search for groceries, items..." 
            placeholderTextColor="#777"
            style={styles.searchInputField}
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollBody}>
        <View style={styles.promoTeaserBadge}>
          <Text style={styles.promoTeaserText}>Get a chance to win exciting gifts ✨</Text>
        </View>

        <Image 
          source={require('../../../../assets/images/hero.png')} 
          style={styles.heroPromoBanner} 
        />

        <Text style={styles.sectionHeadingTitle}>Special Promotions</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalShelf}>
          {HOME_DATA_STORE.promotions.map((promo) => (
            <TouchableOpacity key={promo.id} style={styles.promoCardItem} activeOpacity={0.9}>
              <Text style={styles.promoCardHeader}>{promo.title}</Text>
              <View style={styles.badgeWrapper}>
                <View style={styles.tagCircle}><Text style={styles.tagCircleText}>{promo.tag}</Text></View>
                <Image 
                  source={promo.img} 
                  style={styles.promoItemImage} 
                />
              </View>
              <Text style={styles.promoDescText} numberOfLines={1}>{promo.desc}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionHeadingTitle}>Most Popular</Text>
        <View style={styles.gridMatrixContainer}>
          {HOME_DATA_STORE.mostPopular.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.matrixProductCard} 
              activeOpacity={0.85}
              onPress={() => setSelectedCategoryId(item.id)} 
            >
              <Text style={styles.matrixCardTitle} numberOfLines={2}>{item.name}</Text>
              <View style={styles.matrixImageFrame}>
                <Image source={{ uri: item.img }} style={styles.matrixProductAsset} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionHeadingTitle}>Grocery Essentials</Text>
        <View style={styles.gridMatrixContainer}>
          {HOME_DATA_STORE.groceryEssentials.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.matrixProductCard} 
              activeOpacity={0.85}
              onPress={() => setSelectedCategoryId(item.id)} 
            >
              <Text style={styles.matrixCardTitle} numberOfLines={2}>{item.name}</Text>
              <View style={styles.matrixImageFrame}>
                <Image source={{ uri: item.img }} style={styles.matrixProductAsset} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9F9' },
  premiumHeader: { backgroundColor: '#FFCE00', paddingHorizontal: 16, paddingTop: 45, paddingBottom: 16, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTopRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconActionBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  locationContainer: { flex: 1 },
  locationTitle: { fontSize: 11, color: '#444', textTransform: 'uppercase', fontWeight: '700', letterSpacing: 0.5 },
  addressInlineRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 1 },
  addressLabelText: { fontSize: 14, fontWeight: '800', color: '#000', maxWidth: '88%' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 14, height: 48, marginTop: 16, paddingHorizontal: 14, borderWidth: 1, borderColor: '#E5E7E9' },
  searchIcon: { marginRight: 8 },
  searchInputField: { flex: 1, fontSize: 15, color: '#000', fontWeight: '500' },
  mainScrollBody: { padding: 16, paddingBottom: Platform.OS === 'ios' ? 140 : 120 },
  promoTeaserBadge: { backgroundColor: '#D4EFDF', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 12 },
  promoTeaserText: { fontSize: 12, color: '#196F3D', fontWeight: '800' },
  heroPromoBanner: { width: '100%', height: 180, borderRadius: 16, resizeMode: 'cover', marginBottom: 20 },
  sectionHeadingTitle: { fontSize: 19, fontWeight: '900', color: '#000', marginBottom: 14, marginTop: 10, letterSpacing: -0.3 },
  horizontalShelf: { flexDirection: 'row', marginBottom: 22 },
  promoCardItem: { width: (width - 48) / 2.3, backgroundColor: '#FFF', borderRadius: 16, padding: 12, marginRight: 12, borderWidth: 1, borderColor: '#EAEAEA', justifyContent: 'space-between' },
  promoCardHeader: { fontSize: 14, fontWeight: '800', color: '#000', marginBottom: 6 },
  badgeWrapper: { width: '100%', height: 85, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  tagCircle: { position: 'absolute', top: 0, left: 0, backgroundColor: '#E74C3C', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 10, zIndex: 2 },
  tagCircleText: { color: '#FFF', fontSize: 10, fontWeight: '900' },
  promoItemImage: { width: '80%', height: '80%', resizeMode: 'contain' },
  promoDescText: { fontSize: 12, fontWeight: '600', color: '#555', marginTop: 4 },
  gridMatrixContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 15 },
  matrixProductCard: { width: (width - 44) / 3, backgroundColor: '#FFF', borderRadius: 14, padding: 10, marginBottom: 14, borderWidth: 1, borderColor: '#EAEAEA', justifyContent: 'space-between', minHeight: 135 },
  matrixCardTitle: { fontSize: 12, fontWeight: '800', color: '#000', lineHeight: 15, marginBottom: 6 },
  matrixImageFrame: { width: '100%', height: 65, justifyContent: 'center', alignItems: 'center' },
  matrixProductAsset: { width: '100%', height: '100%', resizeMode: 'contain' },

  subCategoryHeader: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFCE00', paddingTop: Platform.OS === 'ios' ? 50 : 35, paddingBottom: 15, paddingHorizontal: 16 },
  backButtonFrame: { width: 35, height: 40, justifyContent: 'center' },
  subCategoryHeaderTitle: { flex: 1, fontSize: 19, fontWeight: '900', color: '#000', marginLeft: 4 },
  rightSearchActionButton: { width: 35, height: 40, justifyContent: 'center', alignItems: 'flex-end' },
  
  splitContentFrame: { flex: 1, flexDirection: 'row', backgroundColor: '#FFF' },
  
  leftVerticalNavigationShelf: { width: width * 0.24, backgroundColor: '#F2F4F4', borderRightWidth: 1, borderColor: '#E5E7E9' },
  verticalTabItemButton: { width: '100%', paddingVertical: 18, paddingHorizontal: 6, alignItems: 'center', position: 'relative', borderBottomWidth: 0.5, borderColor: '#EAEAEA' },
  verticalTabItemActive: { backgroundColor: '#FFF' },
  miniIndicatorBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, backgroundColor: 'transparent' },
  miniIndicatorBarActive: { backgroundColor: '#FFCE00' },
  verticalTabIconMock: { width: 28, height: 28, resizeMode: 'contain', marginBottom: 6 },
  verticalTabText: { fontSize: 11, fontWeight: '700', color: '#7F8C8D', textAlign: 'center' },
  verticalTabTextActive: { color: '#000', fontWeight: '900' },

  rightProductListingContainer: { flexGrow: 1, padding: 12, backgroundColor: '#FFF' },
  subSectionTitleHeading: { fontSize: 16, fontWeight: '900', color: '#000', marginBottom: 12 },
  innerCategoryPromoStrip: { width: '100%', height: 100, borderRadius: 12, marginBottom: 16, resizeMode: 'cover' },
  
  productListItemCardRow: { flexDirection: 'row', backgroundColor: '#FFF', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F2F3F4', position: 'relative', alignItems: 'center', justifyContent: 'space-between' },
  itemDiscountBadgeFrame: { position: 'absolute', top: 6, left: 6, backgroundColor: '#FF4D4D', paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6, zIndex: 3 },
  itemDiscountBadgeText: { color: '#FFF', fontSize: 9, fontWeight: '900' },
  productThumbnailAsset: { width: 75, height: 75, resizeMode: 'contain', marginRight: 8 },
  
  productMetaInformationBlock: { flex: 1, paddingRight: 6, justifyContent: 'center' },
  productTitleStringText: { fontSize: 13, fontWeight: '800', color: '#2C3E50', lineHeight: 16, marginBottom: 4 },
  deliveryETAContainerRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 4 },
  deliveryETALabelText: { fontSize: 11, color: '#2980B9', fontWeight: '700' },
  pricingStructureContainerRow: { flexDirection: 'row', alignItems: 'baseline' },
  activePriceCurrencyText: { fontSize: 12, fontWeight: '700', color: '#000' },
  activePriceValueText: { fontSize: 15, fontWeight: '900', color: '#000' },
  slashedOriginalPriceText: { fontSize: 11, color: '#95A5A6', textDecorationLine: 'line-through', marginLeft: 6, fontWeight: '600' },

  actionButtonPlacementAnchor: { width: 85, alignItems: 'center', justifyContent: 'center' },
  nativeCirclePlusButton: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, marginLeft: 'auto' },
  expandedQuantityCounterCapsule: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFCE00', borderRadius: 20, paddingHorizontal: 4, paddingVertical: 4, width: '100%', justifyContent: 'space-between' },
  counterMathActionBtn: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  counterValueDisplayNumber: { fontSize: 13, fontWeight: '900', color: '#000', textAlign: 'center' },

  floatingBasketWrapperPanel: { position: 'absolute', bottom: Platform.OS === 'ios' ? 105 : 80, left: 16, right: 16, backgroundColor: '#1A1A1A', borderRadius: 20, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 10, zIndex: 999 },
  deliveryStatusRowMessage: { flexDirection: 'row', alignItems: 'center', gap: 6, borderBottomWidth: 0.5, borderColor: '#333', paddingBottom: 8, marginBottom: 10, paddingHorizontal: 4 },
  deliveryStatusLabelSubtext: { fontSize: 12, color: '#FFF', fontWeight: '600' },
  primaryBasketActionButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 },
  basketBadgeItemCountCircle: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center' },
  basketBadgeCountText: { fontSize: 14, fontWeight: '900', color: '#000' },
  basketMainActionTextTitle: { fontSize: 16, fontWeight: '900', color: '#FFCE00', flex: 1, marginLeft: 12 },
  basketTotalAggregatedPriceValue: { fontSize: 16, fontWeight: '900', color: '#FFF' }
});
