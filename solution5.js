"use strict";
const Book = {
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};
function toggleReadStatus(bookobj) {
    const newbookobj = {
        ...bookobj,
        isRead: true,
    };
    return newbookobj;
}
const result4 = toggleReadStatus(Book);
console.log(result4);
