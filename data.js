/* Madar delivery demo — seeded data. Times are relative to the moment you open it. */
(function () {
  var now = Date.now();
  var min = function (m) { return now - m * 60000; };

  window.SEED = {
    brand_ar: "مَدار للتوصيل",
    brand_en: "Madar Delivery",
    merchants: [
      {
        id: "m1", name_ar: "مشويات أبو طارق", name_en: "Abu Tarek Grill", kind_ar: "مطعم", kind_en: "Restaurant", eta: 30,
        items: [
          { id: "m1i1", name_ar: "كفتة مشوية", name_en: "Grilled kofta", price: 180 },
          { id: "m1i2", name_ar: "فرخة مشوية", name_en: "Grilled chicken", price: 260 },
          { id: "m1i3", name_ar: "طبق أرز", name_en: "Rice plate", price: 40 },
          { id: "m1i4", name_ar: "سلطة طحينة", name_en: "Tahini salad", price: 35 }
        ]
      },
      {
        id: "m2", name_ar: "سوبر ماركت النور", name_en: "Al Nour Market", kind_ar: "بقالة", kind_en: "Grocery", eta: 20,
        items: [
          { id: "m2i1", name_ar: "لبن ٢ لتر", name_en: "Milk 2L", price: 62 },
          { id: "m2i2", name_ar: "عيش بلدي (٥)", name_en: "Baladi bread (5)", price: 15 },
          { id: "m2i3", name_ar: "بيض (٣٠)", name_en: "Eggs (30)", price: 175 },
          { id: "m2i4", name_ar: "زيت عافية ١ لتر", name_en: "Cooking oil 1L", price: 95 }
        ]
      },
      {
        id: "m3", name_ar: "صيدلية العافية", name_en: "Al Afia Pharmacy", kind_ar: "صيدلية", kind_en: "Pharmacy", eta: 15,
        items: [
          { id: "m3i1", name_ar: "بنادول (٢٠)", name_en: "Panadol (20)", price: 45 },
          { id: "m3i2", name_ar: "فيتامين سي", name_en: "Vitamin C", price: 70 },
          { id: "m3i3", name_ar: "كمامات (٥٠)", name_en: "Masks (50)", price: 60 }
        ]
      }
    ],
    drivers: [
      { id: "d1", name_ar: "محمود سيد", name_en: "Mahmoud Sayed", phone: "01001112233", vehicle_ar: "موتوسيكل", vehicle_en: "Motorbike", status: "busy", delivered: 412, rating: 4.9 },
      { id: "d2", name_ar: "أحمد فتحي", name_en: "Ahmed Fathy", phone: "01112223344", vehicle_ar: "موتوسيكل", vehicle_en: "Motorbike", status: "busy", delivered: 287, rating: 4.7 },
      { id: "d3", name_ar: "كريم عبد الله", name_en: "Karim Abdallah", phone: "01223334455", vehicle_ar: "سيارة", vehicle_en: "Car", status: "available", delivered: 156, rating: 4.8 },
      { id: "d4", name_ar: "مصطفى حسن", name_en: "Mostafa Hassan", phone: "01554445566", vehicle_ar: "موتوسيكل", vehicle_en: "Motorbike", status: "busy", delivered: 98, rating: 4.6 },
      { id: "d6", name_ar: "يوسف عادل", name_en: "Youssef Adel", phone: "01066554433", vehicle_ar: "موتوسيكل", vehicle_en: "Motorbike", status: "available", delivered: 203, rating: 4.8 },
      { id: "d5", name_ar: "عمرو خالد", name_en: "Amr Khaled", phone: "01098887766", vehicle_ar: "سيارة", vehicle_en: "Car", status: "off", delivered: 341, rating: 4.5 }
    ],
    orders: [
      {
        id: "o1", no: "ORD-2081", merchantId: "m1",
        customer: { name_ar: "سارة إبراهيم", name_en: "Sara Ibrahim", phone: "01012345678", address_ar: "كفر الشيخ، شارع الجيش، عمارة ٧", address_en: "Kafr El Sheikh, El Geish St, bldg 7" },
        items: [{ name_ar: "كفتة مشوية", name_en: "Grilled kofta", qty: 2, price: 180 }, { name_ar: "طبق أرز", name_en: "Rice plate", qty: 2, price: 40 }],
        fee: 25, pay: "cash", status: "on_the_way", driverId: "d1", createdAt: min(28),
        timeline: [{ st: "new", at: min(28) }, { st: "accepted", at: min(25) }, { st: "picked_up", at: min(14) }, { st: "on_the_way", at: min(9) }]
      },
      {
        id: "o2", no: "ORD-2082", merchantId: "m2",
        customer: { name_ar: "محمد الشريف", name_en: "Mohamed El Sherif", phone: "01198765432", address_ar: "كفر الشيخ، حي الزهور، بلوك ٣", address_en: "Kafr El Sheikh, El Zohour, block 3" },
        items: [{ name_ar: "لبن ٢ لتر", name_en: "Milk 2L", qty: 2, price: 62 }, { name_ar: "بيض (٣٠)", name_en: "Eggs (30)", qty: 1, price: 175 }],
        fee: 20, pay: "card", status: "new", driverId: null, createdAt: min(6),
        timeline: [{ st: "new", at: min(6) }]
      },
      {
        id: "o3", no: "ORD-2083", merchantId: "m3",
        customer: { name_ar: "هدى مصطفى", name_en: "Hoda Mostafa", phone: "01234567890", address_ar: "كفر الشيخ، شارع المستشفى، برج الأمل", address_en: "Kafr El Sheikh, Hospital St, Al Amal tower" },
        items: [{ name_ar: "بنادول (٢٠)", name_en: "Panadol (20)", qty: 1, price: 45 }, { name_ar: "فيتامين سي", name_en: "Vitamin C", qty: 2, price: 70 }],
        fee: 15, pay: "cash", status: "picked_up", driverId: "d2", createdAt: min(19),
        timeline: [{ st: "new", at: min(19) }, { st: "accepted", at: min(17) }, { st: "picked_up", at: min(11) }]
      },
      {
        id: "o4", no: "ORD-2084", merchantId: "m1",
        customer: { name_ar: "شركة دلتا للتأمين", name_en: "Delta Insurance", phone: "01055556666", address_ar: "كفر الشيخ، المنطقة الصناعية، مبنى الإدارة", address_en: "Kafr El Sheikh, industrial zone, admin building" },
        items: [{ name_ar: "فرخة مشوية", name_en: "Grilled chicken", qty: 4, price: 260 }, { name_ar: "سلطة طحينة", name_en: "Tahini salad", qty: 4, price: 35 }],
        fee: 40, pay: "card", status: "delivered", driverId: "d3", createdAt: min(95),
        timeline: [{ st: "new", at: min(95) }, { st: "accepted", at: min(92) }, { st: "picked_up", at: min(78) }, { st: "on_the_way", at: min(70) }, { st: "delivered", at: min(58) }]
      },
      {
        id: "o5", no: "ORD-2085", merchantId: "m2",
        customer: { name_ar: "أم يوسف", name_en: "Om Youssef", phone: "01077778888", address_ar: "كفر الشيخ، قرية دسوق، بجوار المسجد الكبير", address_en: "Kafr El Sheikh, Desouk village, by the grand mosque" },
        items: [{ name_ar: "زيت عافية ١ لتر", name_en: "Cooking oil 1L", qty: 3, price: 95 }, { name_ar: "عيش بلدي (٥)", name_en: "Baladi bread (5)", qty: 2, price: 15 }],
        fee: 30, pay: "cash", status: "accepted", driverId: "d4", createdAt: min(12),
        timeline: [{ st: "new", at: min(12) }, { st: "accepted", at: min(10) }]
      },
      {
        id: "o6", no: "ORD-2080", merchantId: "m3",
        customer: { name_ar: "طارق عبد العزيز", name_en: "Tarek Abdelaziz", phone: "01066667777", address_ar: "كفر الشيخ، شارع سعد زغلول", address_en: "Kafr El Sheikh, Saad Zaghloul St" },
        items: [{ name_ar: "كمامات (٥٠)", name_en: "Masks (50)", qty: 1, price: 60 }],
        fee: 15, pay: "cash", status: "canceled", driverId: null, createdAt: min(150),
        timeline: [{ st: "new", at: min(150) }, { st: "canceled", at: min(146) }]
      }
    ]
  };
})();
