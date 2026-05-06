interface myBook{
    title: string;
    author:string;
    publishedYear: number;

}

const Book:myBook={
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};

type Newbook = {
  title:string;
  author:string;
  publishedYear: number;
  isRead:boolean;
};

function toggleReadStatus(bookobj:myBook):Newbook{
   const newbookobj={
    ...bookobj,
    isRead: true,
   }

   return newbookobj;

}

const result4= toggleReadStatus(Book);
console.log(result4);