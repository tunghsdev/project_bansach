// Dữ liệu sách
const books = [
    // Sách mới
    { id: 1, name: "Nina ở thị trấn cao nguyên - Tập 2", price: "34,200đ", img: "./assets/img/trangchu/nina.png", category: "Sách mới", description: "Một cuốn tiểu thuyết lãng mạn từ nhà xuất bản nổi tiếng. Câu chuyện tình yêu đầy cảm xúc lấy bối cảnh một thị trấn nhỏ yên bình.", rating: 4.8, reviews: 156 },
    { id: 2, name: "Những ngày tết ta", price: "81,000đ", img: "./assets/img/trangchu/tet.png", category: "Sách mới", description: "Những kỷ niệm đẹp về những ngày tết. Bộ sưu tập các câu chuyện xúc động về gia đình và truyền thống.", rating: 4.9, reviews: 203 },
    { id: 3, name: "World Trigger - Tập 4", price: "31,500đ", img: "./assets/img/trangchu/worldtrigger.png", category: "Sách mới", description: "Một manga hành động đầy kịch tính. Cuộc chiến với quái vật siêu nhiên quyết liệt.", rating: 4.7, reviews: 189 },
    { id: 4, name: "Những người bạn từ trang sách", price: "85,500đ", img: "./assets/img/trangchu/bantusach.png", category: "Sách mới", description: "Câu chuyện về những trang sách và bạn bè. Một bài học về tình bạn và sức mạnh của sách.", rating: 4.9, reviews: 245 },

    // Sách bán chạy nhất
    { id: 5, name: "Shin - Cậu bé bút chì - Tập 1", price: "19,500đ", img: "./assets/img/trangchu/shin.png", category: "Bán chạy nhất", description: "Manga vui nhộn về cuộc sống của cậu bé Shin. Những tình huống hài hước và dễ thương.", rating: 4.6, reviews: 312 },
    { id: 6, name: "Naruto - Quyển 20", price: "21,000đ", img: "./assets/img/trangchu/naruto.png", category: "Bán chạy nhất", description: "Tiếp tục những phiêu lưu của Naruto. Những trận đấu kịch tính và phát triển nhân vật.", rating: 4.8, reviews: 428 },
    { id: 7, name: "One Piece - Tập 101", price: "25,000đ", img: "./assets/img/trangchu/onepi.png", category: "Bán chạy nhất", description: "Cuộc phiêu lưu của Luffy tiếp tục. Những hải tặc mạnh mẽ và câu chuyện đầy cảm xúc.", rating: 4.9, reviews: 567 },
    { id: 8, name: "Chú thuật hồi chiến - Tập 1", price: "30,000đ", img: "./assets/img/trangchu/akutami.png", category: "Bán chạy nhất", description: "Một bộ manga siêu nhiên đầy hấp dẫn. Những chiến dịch linh hồn và kỹ năng thần kỳ.", rating: 4.7, reviews: 298 },

    // Manga collection
    { id: 9, name: "XE BUÝT ĐƯA EM ĐI", price: "36,000đ", img: "./assets/img/trangchu/xebuyt.png", category: "Manga", description: "Một cuốn sách thiếu nhi vui nhộn. Cuộc phiêu lưu trên một chiếc xe buýt kỳ diệu.", rating: 4.5, reviews: 134 },
    { id: 10, name: "Ninja Rontaro - Tập 19", price: "36,000đ", img: "./assets/img/trangchu/rantaro.png", category: "Manga", description: "Cuộc phiêu lưu của Rontaro. Những kỹ năng ninja tuyệt vời và bí mật gia tộc.", rating: 4.6, reviews: 178 },
    { id: 11, name: "Doctor Stone - Tập 21", price: "22,500đ", img: "./assets/img/trangchu/drstone.png", category: "Manga", description: "Manga khoa học viễn tưởng hấp dẫn. Khám phá công nghệ trong một thế giới mới.", rating: 4.8, reviews: 267 },
    { id: 12, name: "Đội quân Doraemon - Tập 4", price: "19,800đ", img: "./assets/img/trangchu/doraemondoiquan.png", category: "Manga", description: "Những cuộc phiêu lưu của Doraemon. Những gadget kỳ lạ và hài hước.", rating: 4.7, reviews: 298 },

    // Sách kỹ năng
    { id: 13, name: "THIỀN ĐỊNH MỖI NGÀY", price: "118,000đ", img: "./assets/img/trangchu/thiendinh.png", category: "Sách kỹ năng", description: "Hướng dẫn thiền định hàng ngày để cải thiện sức khỏe tinh thần. Những bài tập đơn giản nhưng hiệu quả.", rating: 4.9, reviews: 456 },
    { id: 14, name: "MỘT NĂM SỐNG TỬ TẾ", price: "168,000đ", img: "./assets/img/trangchu/tute.png", category: "Sách kỹ năng", description: "Học cách sống tử tế trong một năm. Những thử thách hàng ngày để cải thiện cuộc sống.", rating: 4.8, reviews: 334 },
    { id: 15, name: "THAY ĐỔI CUỘC SỐNG VỚI NHÂN SỐ HỌC", price: "181,040đ", img: "./assets/img/trangchu/sohoc.png", category: "Sách kỹ năng", description: "Khám phá sức mạnh của nhân số học. Hiểu bản thân qua con số và số phận.", rating: 4.6, reviews: 212 },
    { id: 16, name: "DÁM NGHĨ LẠI", price: "117,600đ", img: "./assets/img/trangchu/damnghi.png", category: "Sách kỹ năng", description: "Một cuốn sách kích thích tư duy sáng tạo. Thay đổi cách bạn suy nghĩ, thay đổi cuộc sống.", rating: 4.7, reviews: 289 }
];

// Hàm tìm kiếm sách
function searchBooks(query) {
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();
    return books.filter(book =>
        book.name.toLowerCase().includes(lowerQuery) ||
        book.description.toLowerCase().includes(lowerQuery)
    );
}

// Lấy thông tin sách theo ID
function getBookById(id) {
    return books.find(book => book.id === parseInt(id));
}

// Xử lý sự kiện tìm kiếm
function handleSearch() {
    const searchInput = document.querySelector('.search-container input');
    const searchQuery = searchInput ? searchInput.value : '';

    if (searchQuery.trim()) {
        // Lưu trữ query tìm kiếm vào localStorage
        localStorage.setItem('searchQuery', searchQuery);
        localStorage.setItem('searchResults', JSON.stringify(searchBooks(searchQuery)));

        // Chuyển hướng đến trang tìm kiếm
        window.location.href = './product-detail.html?type=search';
    }
}

// Xử lý sự kiện click vào sách
function handleBookClick(bookId) {
    localStorage.setItem('selectedBookId', bookId);
    window.location.href = './product-detail.html?id=' + bookId;
}

// Khởi tạo
document.addEventListener('DOMContentLoaded', function () {
    // Xử lý search button
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', handleSearch);
    }

    // Xử lý Enter key trong search input
    const searchInput = document.querySelector('.search-container input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // Thêm click event cho các sách
    const bookItems = document.querySelectorAll('.book-item');
    bookItems.forEach((item, index) => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function () {
            // ID sách tương ứng với thứ tự trong danh sách
            handleBookClick(index + 1);
        });
    });
});
