export async function load({url, fetch}) {
    const last = url.searchParams.get('last');
    const apiURL = last ? `/api/books?last=${last}` :`/api/books`;

    const response = await fetch (apiURL);
    const result = await response.json();

    return{
        books: result.books,
        lastCursor: result.lastCursor
    }

}