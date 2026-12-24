/*
  Printed copies of the study guides (coil bound, printed and shipped by Lulu), shown in the LMS Catalog.
  All five program pages read this one file. Each key is the book's LMS course id.
  price: what students see. It must match the price in Lulu Direct and in the website's assets/config.js ("print").
  url:   the book's Lulu Direct Checkout Link. Leave it empty to show the eBook only.
  title, description, image: optional; replace the course's own wording and picture in the Catalog.
  eBook prices are not here; they come from the course in Supabase.
*/
window.PRINT_BOOKS = {
  // A Visual Study Guide for the CAPM Exam
  "55a6dda5-2580-a51d-c211-d91d20aa6667": { price: "$39", url: "https://svc.lulu.com/?items=2aef1bf2-f420-44c2-9ea0-3af381b5b54d" },
  // PMP Exam Study Book
  "9b150da3-9d6b-c7d5-8dad-dffc359e2593": { price: "$59", url: "https://svc.lulu.com/?items=10b332d2-f264-448d-9ddc-d1080d1bedb9" },
  // The Complete PMP Visual System
  "4eda69c4-614c-4706-c7c4-4e3bb85c3139": { price: "$45", url: "https://svc.lulu.com/?items=8f106b37-2a13-4fea-a5d9-a9fe754d1e75" },
  // PMP bundle: one Lulu cart holding both printed books
  "22779ab0-f0dd-1129-1299-b2c9b3643185": { price: "$89", url: "https://svc.lulu.com/?items=323c6ccf-02b7-4fab-b9c2-eb944af0368e&items=c9ef6451-12b9-4d82-9ae7-20d66d89bbe2",
    // Shown while the printed bundle is offered, because the 25% saving is on the eBooks only
    title: "PMP Book Bundle", description: "PMP Exam Study Book + The Complete PMP Visual System. Save 25% on the eBooks.",
    image: "assets/books/pmp-bundle-both.jpg" }
};
