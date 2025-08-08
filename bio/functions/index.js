export async function onRequest(context) {
    const response = await context.next();
    let html = await response.text();
    
    // Ini akan menambahkan komentar di akhir halaman
    html = html.replace('</body>', '</body>');

    return new Response(html, response);
}