///////////////////////////////////////////////////////////////////////////////////////////////////////
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const songName = $(".song__name");
const singerName = $(".song__singer");
const cdImg = $(".cd__img");
const audio = $("#audio");
const playlist = $(".playlist__container");
const playlistList = $(".playlist__list");
const progressBar = $(".progress-bar");
const progressValue = $(".progress-bar__value");
const btnPlay = $(".btn__play");
const btnPrev = $(".btn__prev");
const btnNext = $(".btn__next");
const btnRandom = $(".btn__shuffle");
const btnRepeat = $(".btn__repeat");
const btnList = $(".list-icon");
const btnClose = $(".playlist__icon-close");
const songCurrentTime = $(".progress-time__current");
const songDuration = $(".progress-time__duration");
const volumeBar = $(".volume-bar");
const volumeValue = $(".volume-bar__value");
const volumeBtn = $(".volume");
const volumeHigh = $(".volume--high");
const volumeLow = $(".volume--low");
const volumeMute = $(".volume--mute");

const songPlayedList = new Set();
const ALBUM_STORAGE_KEY = "nhaccuathu.albums.v1";

const app = {
    currentIndex: 0,
    currentVolume: 0.5,
    isPlaying: false,
    isRandom: false,
    isRepeat: false,
    isRepeat1: false,
    isMute: false,
    isHoldProgressBar: false,
    isHoldVolumeBar: false,
    albums: [],
    viewAlbumId: null,
    playbackAlbumId: null,
    albumStorageMessage: "",
    albumStorageBlocked: false,

    songs: [
        {
            name: "tâm (orchestra version)",
            singer: "mer",
            path: "./assets/music/tâm (orchestra version) - mer.mp3",
            image: "./assets/img/tam-v2.jpg",
        }, 
        {
            name: "Tâm",
            singer: "Mer",
            path: "./assets/music/tâm - mer.mp3",
            image: "./assets/img/tam.jpg",
        },
        {
            name: "Chiếc Ghế Trống",
            singer: "Mer",
            path: "./assets/music/Chiếc Ghế Trống (A song in support of UNICEF) - Mer.mp3",
            image: "./assets/img/chiecghetrong.jpg",
        },
        {
            name: "Somewhere",
            singer: "Groovyroom (Feat. Suran, pH-1)",
            path: "./assets/music/어디쯤에(Somewhere) - GroovyRoom (그루비룸) (Feat. Suran, pH-1).mp3",
            image: "./assets/img/somewhere.jpg",
        },
        {
            name: "그래 그냥 내게 바로 (Skip And Kiss)",
            singer: "식케이 (Sik-K) (Prod. GroovyRoom) ",
            path: "./assets/music/식케이 (Sik-K) - 그래 그냥 내게 바로 (Skip And Kiss) (Prod. GroovyRoom).mp3",
            image: "./assets/img/skipandkiss.jpg",
        },
        {
            name: "My Paradise",
            singer: "CHUNG HA Feat. VINXEN",
            path: "./assets/music/My Paradise (Feat. CHUNG HA, VINXEN) (My Paradise (Feat. 청하, VINXEN)).mp3",
            image: "./assets/img/myparadisegroovy.jpg",
        },
        {
            name: "Blue Moon",
            singer: "Prod. GroovyRoom",
            path: "./assets/music/BLUE MOON - HYOLYN (Prod. GroovyRoom).mp3",
            image: "./assets/img/bluemoon.jpg",
        },
        {
            name: "TODAY(오늘은)",
            singer: "NELL, GROOVYROOM",
            path: "./assets/music/NELL, GROOVYROOM(넬, GROOVYROOM) _ TODAY(오늘은).mp3",
            image: "./assets/img/todaygroovyroom.jpg",
        },
        {
            name: "Yes or No",
            singer: "GroovyRoom (Feat. MINJI of New Jeans, DEAN)",
            path: "./assets/music/GroovyRoom - Yes or No (Feat. MINJI of New Jeans, DEAN).mp3",
            image: "./assets/img/yesornogr.jpg",
        },
        {
            name: "Lần cuối (Cover)",
            singer: "Gia Nghi",
            path: "./assets/music/Lần cuối - Gia Nghi.mp3",
            image: "./assets/img/gianghi.jpg",
        },
        {
            name: "Nụ hôn Bisou",
            singer: "Mike",
            path: "./assets/music/Nụ hôn Bisou - Mike.mp3",
            image: "./assets/img/nuhonbisou.jpg",
        },
        {
            name: "Until I Found You",
            singer: "Stephen Sanchez (ft Em Beihold)",
            path: "./assets/music/Until I Found You (Juliet to your Romeo) - Stephen Sanchez ft. Em Beihold.mp3",
            image: "./assets/img/untilifoundyou.jpg",
        },
        {
            name: "Rapper Thích Ka",
            singer: "Mikelodic",
            path: "./assets/music/Rapper Thích Ka - Mikelodic.mp3",
            image: "./assets/img/rapperthichka.jpg",
        },
        {
            name: "Đủ trải sẽ thấm",
            singer: "Mikelodic x Chiennhatlang",
            path: "./assets/music/Đủ trải sẽ thấm - Mikelodic x Chiennhatlang.mp3",
            image: "./assets/img/tune04.jpg",
        },
        {
            name: "Thần Tượng",
            singer: "Mikelodic",
            path: "./assets/music/Thần Tượng - Mikelodic.mp3",
            image: "./assets/img/thantuong.jpg",
        },
        {
            name: "Lần Cuối (đi bên em xót xa người ơi)",
            singer: "Ngọt",
            path: "./assets/music/LẦN CUỐI (đi bên em xót xa người ơi) - Ngọt.mp3",
            image: "./assets/img/lancuoi.jpg",
        },
        {
            name: "Chạng Vạng",
            singer: "Lãng",
            path: "./assets/music/CHẠNG VẠNG - LÃNG.mp3",
            image: "./assets/img/changvang.jpg",
        },
        {
            name: "Stay With Me",
            singer: "Miki Matsubara",
            path: "./assets/music/Stay With Me - Miki Matsubara.mp3",
            image: "./assets/img/staywithme.jpg",
        },
        {
            name: "Cung đường lẻ loi",
            singer: "Mikelodic",
            path: "./assets/music/Cung đường lẻ loi - Mikelodic.mp3",
            image: "./assets/img/mike.jpg",
        },
        {
            name: "Traveler",
            singer: "숀 (SHAUN)",
            path: "./assets/music/Traveler - 숀 (SHAUN).mp3",
            image: "./assets/img/traveler.jpg",
        },
        {
            name: "Thiếu Niên K",
            singer: "Mike (prod. by Huynh Joy)",
            path: "./assets/music/Thiếu Niên K - Mike (prod. by Huynh Joy).mp3",
            image: "./assets/img/thieunienk.jpg",
        },
        {
            name: "Khúc Ca Vàng",
            singer: "Mikelodic",
            path: "./assets/music/Khúc Ca Vàng- Mikelodic.mp3",
            image: "./assets/img/khuccavang.jpg",
        },
        {
            name: "Out of Time",
            singer: "The Weekend",
            path: "./assets/music/Out of Time - The Weekend.mp3",
            image: "./assets/img/outoftime.jpg",
        },
        {
            name: "Ly",
            singer: "Mike",
            path: "./assets/music/Ly - Mike.mp3",
            image: "./assets/img/ly.png",
        },
        {
            name: "Lời tâm sự số 3",
            singer: "Mike",
            path: "./assets/music/lời tâm sự số 3 - Mike.mp3",
            image: "./assets/img/loitamsuso3.jpg",
        },
        {
            name: "Waiting For Love",
            singer: "Avicii",
            path: "./assets/music/Waiting For Love - Avicii.mp3",
            image: "./assets/img/waitingforlove.jpg",
        },
        {
            name: "Thanh Bần",
            singer: "Mike",
            path: "./assets/music/Thanh Bần - Mike.mp3",
            image: "./assets/img/thanhban.jpg",
        },
        {
            name: "Lần cuối",
            singer: "Hoaprox x Dex Rework feat. Dang Minh",
            path: "./assets/music/Lần cuối - (Hoaprox x Dex Rework) feat. Dang Minh.mp3",
            image: "./assets/img/lancuoihoaprox.jpg",
        },
        {
            name: "nguyên xi",
            singer: "Mike x Namlee",
            path: "./assets/music/nguyên xi (mv 8K 18 triệu màu) - Mike x Namcocain.mp3",
            image: "./assets/img/nguyenxi.jpg",
        },
        {
            name: "Em",
            singer: "Cậu Phát (Prod. by TOIL)",
            path: "./assets/music/Em - Cậu Phát (Prod. by TOIL).mp3",
            image: "./assets/img/gio.jpg",
        },
        {
            name: "Teo Huyền Tèo",
            singer: "NAMCOCAIN",
            path: "./assets/music/TEO HUYỀN TÈO - NAMCOCAIN.mp3",
            image: "./assets/img/teohuyenteo.jpg",
        },
        {
            name: "Nơi Ta Sống",
            singer: "Long Nón Lá x Mikelodic",
            path: "./assets/music/Nơi Ta Sống - Mikelodic feat. Long Nón Lá.mp3",
            image: "./assets/img/noitasong.jpg",
        },
        {
            name: "Lời Nhắn",
            singer: "QUYẾCH (ft. SANGPUY - ERI LIAO - NHƯ KHUÊ)",
            path: "./assets/music/LỜI NHẮN - QUYẾCH (ft. SANGPUY - ERI LIAO - NHƯ KHUÊ).mp3",
            image: "./assets/img/loinhan.jpg",
        },
        {
            name: "Thanh Âm Da Vàng",
            singer: "Mike",
            path: "./assets/music/THANH ÂM DA VÀNG - MIKE.mp3",
            image: "./assets/img/thanhamdavang.jpg",
        },
        {
            name: "Thanh Âm Miền Núi",
            singer: "Double2T",
            path: "./assets/music/Thanh Âm Miền Núi - Double2T.mp3",
            image: "./assets/img/d2t.jpg",
        },
        {
            name: "Trầu Văn Trap",
            singer: "Lãng",
            path: "./assets/music/Trầu Văn Trap - Mike.mp3",
            image: "./assets/img/trauvantrap.jpg",
        },
        {
            name: "NOT OK",
            singer: "로꼬 (Loco) Feat. 민니 (여자)아이들)",
            path: "./assets/music/NOT OK - 로꼬 (Loco) (Feat. 민니 (여자)아이들)).mp3",
            image: "./assets/img/notokay.png",
        },
        {
            name: "Alone",
            singer: "쿠기 (Coogie) Feat. 이하이 (LeeHi)",
            path: "./assets/music/Alone - 쿠기 (Coogie) (Feat. 이하이 (LeeHi)).mp3",
            image: "./assets/img/alone.jpg",
        },
        {
            name: "For A Better Day",
            singer: "Avicii",
            path: "./assets/music/For A Better Day - Avicii.mp3",
            image: "./assets/img/forthebetterday.jpg",
        },
        {
            name: "Bạn thỏ tivi nhỏ",
            singer: "Ngọt",
            path: "./assets/music/Bạn thỏ tivi nhỏ - Ngọt.mp3",
            image: "./assets/img/banthotivinho.jpg",
        },
        {
            name: "Ở Trong Khu Rừng",
            singer: "Nguyễn Hùng",
            path: "./assets/music/Nguyễn Hùng - Ở Trong Khu Rừng.mp3",
            image: "./assets/img/otrongkhurung.jpg",
        },
        {
            name: "Without You",
            singer: "Avicii ft. Sandro Cavazza",
            path: "./assets/music/Without You - Avicii ft. Sandro Cavazza.mp3",
            image: "./assets/img/withoutyou.jpg",
        },
        {
            name: "Bầu Trời Mới",
            singer: "Da LAB ft. Minh Tốc & Lam",
            path: "./assets/music/Bầu Trời Mới - Da LAB ft. Minh Tốc & Lam.mp3",
            image: "./assets/img/bautroimoi.jpg",
        },
        {
            name: "Bước Qua Mùa Cô Đơn",
            singer: "Vũ",
            path: "./assets/music/BƯỚC QUA MÙA CÔ ĐƠN - Vũ.mp3",
            image: "./assets/img/buocquamuacodon.jpg",
        },
        {
            name: "Chuyện Đôi Ta",
            singer: "Emcee L (Da LAB) ft Muộii",
            path: "./assets/music/Chuyện Đôi Ta - Emcee L (Da LAB) ft Muộii.mp3",
            image: "./assets/img/chuyendoita.jpg",
        },
        {
            name: "Rather Be",
            singer: "Clean Bandit ft. Jess Glynne",
            path: "./assets/music/Rather Be - Clean Bandit ft. Jess Glynne.mp3",
            image: "./assets/img/ratherbe.jpg",
        },
        {
            name: "Đi Theo Bóng Mặt Trời",
            singer: "Đen ft. Tăng Ngân Hà, Maius Philharmonic",
            path: "./assets/music/Đi Theo Bóng Mặt Trời - Đen ft. Tăng Ngân Hà, Maius Philharmonic.mp3",
            image: "./assets/img/ditheobongmattroi.jpg",
        },
        {
            name: "Đôi bờ",
            singer: "KraziNoyze ft. BlakRay, DSK",
            path: "./assets/music/Đôi bờ - KraziNoyze ft. BlakRay, DSK.mp3",
            image: "./assets/img/doibo.jpg",
        },
        {
            name: "Nấu ăn cho em",
            singer: "Đen ft. PiaLinh",
            path: "./assets/music/Nấu ăn cho em - Đen ft. PiaLinh.mp3",
            image: "./assets/img/nauanchoem.jpg",
        },
        {
            name: "À Lôi",
            singer: "Double2T x Masew",
            path: "./assets/music/À Lôi - Double2T x Masew.mp3",
            image: "./assets/img/aloi.jpg",
        },
        {
            name: "Du Ca Khúc",
            singer: "Mer ft. Lazii",
            path: "./assets/music/DU CA KHÚC - MER FT. LAZII.mp3",
            image: "./assets/img/ducakhuc.jpg",
        },
        {
            name: "Đừng Làm Trái Tim Anh Đau (remake)",
            singer: "Obito",
            path: "./assets/music/Đừng Làm Trái Tim Anh Đau - Obito (remake).mp3",
            image: "./assets/img/dunglamtraitimanhdau.jpg",
        },
        {
            name: "Em Đừng Khóc",
            singer: "Chillies",
            path: "./assets/music/Em Đừng Khóc - Chillies.mp3",
            image: "./assets/img/emdungkhoc.jpg",
        },
        {
            name: "Em Không Đi Đâu",
            singer: "QNT (feat. Giang)",
            path: "./assets/music/Em Không Đi Đâu - QNT (feat. Giang).mp3",
            image: "./assets/img/emkhongdidau.jpg",
        },
        {
            name: "Hẹn em mai sau gặp lại",
            singer: "Emcee L ft. Lamoon",
            path: "./assets/music/Hẹn em mai sau gặp lại - Emcee L ft. Lamoon.mp3",
            image: "./assets/img/henemmaisaugaplai.jpg",
        },
        {
            name: "Hoa Hồng",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/HOA HỒNG - Hà Anh Tuấn.mp3",
            image: "./assets/img/hoahong.jpg",
        },
        {
            name: "Huyền Vi",
            singer: "Masew",
            path: "./assets/music/HUYỀN VI - MASEW.mp3",
            image: "./assets/img/huyenvi.jpg",
        },
        {
            name: "CORNER STORE",
            singer: "MACKLEMORE FEAT DAVE B & TRAVIS THOMPSON",
            path: "./assets/music/CORNER STORE - MACKLEMORE FEAT DAVE B & TRAVIS THOMPSON.mp3",
            image: "./assets/img/cornerstore.jpg",
        },
        {
            name: "Happier",
            singer: "Marshmello ft. Bastille",
            path: "./assets/music/Happier - Marshmello ft. Bastille.mp3",
            image: "./assets/img/happier.jpg",
        },
        {
            name: "Du Miên",
            singer: "Mer",
            path: "./assets/music/DU MIÊN - MER.mp3",
            image: "./assets/img/dumien.jpg",
        },
        {
            name: "Ước hẹn thiện duyên",
            singer: "Mer",
            path: "./assets/music/ƯỚC HẸN THIỆN DUYÊN - Mer.mp3",
            image: "./assets/img/uocnguyenthienduyen.jpg",
        },
        {
            name: "Nếu Những Tiếc Nuối",
            singer: "Vũ",
            path: "./assets/music/Nếu Những Tiếc Nuối - Vũ.mp3",
            image: "./assets/img/neunhungtiecnuoi.jpg",
        },
        {
            name: "Chuyện Dở Dang",
            singer: "Ngọt",
            path: "./assets/music/Chuyen Do Dang - Ngọt.mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Chuyển Kênh",
            singer: "Ngọt",
            path: "./assets/music/CHUYỂN KÊNH (sản phẩm này không phải là thuốc) - Ngọt.mp3",
            image: "./assets/img/chuyenkenh.jpg",
        },
        {
            name: "Thấy Chưa",
            singer: "Ngọt",
            path: "./assets/music/Thấy Chưa - Ngọt.mp3",
            image: "./assets/img/thaychua.jpg",
        },
        {
            name: "Cho Tôi Lang Thang",
            singer: "Ngọt ft. Đen",
            path: "./assets/music/Cho Tôi Lang Thang - Ngọt vc. Đen.mp3",
            image: "./assets/img/chotoilangthang.jpg",
        },
        {
            name: "NGƯỜI BÌNH THƯỜNG",
            singer: "VŨ CÁT TƯỜNG",
            path: "./assets/music/NGƯỜI BÌNH THƯỜNG - VŨ CÁT TƯỜNG.mp3",
            image: "./assets/img/nguoibinhthuong.jpg",
        },
        {
            name: "Chết đi cho rồi",
            singer: "Nguyễn Hồng Giang (feat Cam & Quỳnh)",
            path: "./assets/music/Chết đi cho rồi - Nguyễn Hồng Giang (feat Cam & Quỳnh).mp3",
            image: "./assets/img/chetdichoroi.jpg",
        },
        {
            name: "NHỮNG LỜI HỨA BỎ QUÊN",
            singer: "VŨ. x DEAR JANE",
            path: "./assets/music/NHỮNG LỜI HỨA BỎ QUÊN - VŨ. x DEAR JANE.mp3",
            image: "./assets/img/nhungloihuaboquen.jpg",
        },
        {
            name: "Hay Là",
            singer: "Ngọt",
            path: "./assets/music/Hay La - Ngọt.mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Vui Vẻ",
            singer: "Oát x Astronormous",
            path: "./assets/music/Vui Vẻ - Oát x Astronormous.mp3",
            image: "./assets/img/vuive.png",
        },
        {
            name: "Tell The Kids I Love Them",
            singer: "Obito ft. SHIKI",
            path: "./assets/music/Tell The Kids I Love Them - Obito ft. SHIKI.mp3",
            image: "./assets/img/obito.jpg",
        },
        {
            name: "Phép Màu",
            singer: "Mounter x MAYDAYs, Minh Tốc",
            path: "./assets/music/Phép Màu - Maydays.mp3",
            image: "./assets/img/phepmau.jpg",
        },
        {
            name: "Quen Lắm",
            singer: "Ngọt",
            path: "./assets/music/Quen Lắm - Ngọt.mp3",
            image: "./assets/img/suyt2.jpg",
        },
        {
            name: "QUERRY",
            singer: "QNT x TRUNG TRẦN ft RPT MCK (Prod. By RASTZ)",
            path: "./assets/music/QUERRY - QNT x TRUNG TRẦN ft RPT MCK (Prod. By RASTZ).mp3",
            image: "./assets/img/querry.jpg",
        },
        {
            name: "Mơ Làm Ma",
            singer: "Ngọt (ft. Thỏ Trauma)",
            path: "./assets/music/Mo Lam Ma - Ngọt (ft. Thỏ Trauma).mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Rather Be - Without Me [Mashup]",
            singer: "Eminem ft. Clean Bandit",
            path: "./assets/music/Rather Be x Without Me [Mashup] - Eminem ft. Clean Bandit.mp3",
            image: "./assets/img/ratherbexwithoutme.jpg",
        },
        {
            name: "These Days",
            singer: "Rudimental (feat. Jess Glynne, Macklemore & Dan Caplen)",
            path: "./assets/music/These Days - Rudimental (feat. Jess Glynne, Macklemore & Dan Caplen).mp3",
            image: "./assets/img/thesedays.jpg",
        },
        {
            name: "SAY EM",
            singer: "QNT ft. REFUND BAND",
            path: "./assets/music/SAY EM - QNT ft. REFUND BAND.mp3",
            image: "./assets/img/sayem.jpg",
        },
        {
            name: "Hướng Dương",
            singer: "Thắng",
            path: "./assets/music/Hướng Dương - Thắng.mp3",
            image: "./assets/img/huongduong.jpg",
        },
        {
            name: "thap drill tu do",
            singer: "nghiem tong prod. gaz",
            path: "./assets/music/thap drill tu do - nghiem tong prod. gaz.mp3",
            image: "./assets/img/thapdrilltudo.jpg",
        },
        {
            name: "Soạn",
            singer: "The Cassette",
            path: "./assets/music/Soạn - The Cassette.mp3",
            image: "./assets/img/soan.jpg",
        },
        {
            name: "Treo (2-00 AM)",
            singer: "The Cassette",
            path: "./assets/music/Treo (2-00 AM) - The Cassette.mp3",
            image: "./assets/img/treo.jpg",
        },
        {
            name: "Nhớ Một Người",
            singer: "THE SHEEP",
            path: "./assets/music/Nhớ Một Người - THE SHEEP.mp3",
            image: "./assets/img/nhomotnguoi.jpg",
        },
        {
            name: "Tình Thật Tình Mơ",
            singer: "Mer",
            path: "./assets/music/Tình Thật Tình Mơ - Mer.mp3",
            image: "./assets/img/tinhthattinhmo.jpg",
        },
        {
            name: "LONELY LOVE",
            singer: "Trang Hàn x TDK x Hoàng Thống",
            path: "./assets/music/LONELY LOVE - Trang Hàn x TDK x Hoàng Thống.mp3",
            image: "./assets/img/lonelylove.jpg",
        },
        {
            name: "Trước Khi Em Tồn Tại",
            singer: "Thắng",
            path: "./assets/music/Trước Khi Em Tồn Tại - Thắng.mp3",
            image: "./assets/img/caidautien.jpg",
        },
        {
            name: "SÀI GÒN TÔI MƯA",
            singer: "TUYÊN (ft. MC GOKU)",
            path: "./assets/music/SÀI GÒN TÔI MƯA - TUYÊN (ft. MC GOKU).mp3",
            image: "./assets/img/tuyen.jpg",
        },
        {
            name: "VIETNAM - My Home",
            singer: "Masew, MyoMouse, Nguyen Loi",
            path: "./assets/music/VIETNAM (My Home) - Masew, MyoMouse, Nguyen Loi.mp3",
            image: "./assets/img/vietnammyhome.jpg",
        },
        {
            name: "Wind",
            singer: "Akeboshi",
            path: "./assets/music/Wind - Akeboshi.mp3",
            image: "./assets/img/wind.jpg",
        },
        {
            name: "Flyday Chinatown",
            singer: "Yasuha",
            path: "./assets/music/Flyday Chinatown - Yasuha.mp3",
            image: "./assets/img/flydaychinatown.jpg",
        },
        {
            name: "노래(THE SONG)",
            singer: "Zion.T",
            path: "./assets/music/노래(THE SONG) - Zion.T.mp3",
            image: "./assets/img/thesong.jpg",
        },
        {
            name: "주지마",
            singer: "로꼬 (Loco), 화사 (마마무)",
            path: "./assets/music/화사 (마마무) - 로꼬 (Loco) 주지마.mp3",
            image: "./assets/img/주지마.jpg",
        },
        {
            name: "밤양갱",
            singer: "비비 (BIBI)",
            path: "./assets/music/밤양갱 - BIBI.mp3",
            image: "./assets/img/bibi.jpg",
        },
        {
            name: "어디쯤에 (Somewhere) (instrumental)",
            singer: "Groovyroom",
            path: "./assets/music/어디쯤에 (Somewhere) (inst.) - Groovyroom.mp3",
            image: "./assets/img/somewhere.jpg",
        },
        {
            name: "Yoru ni Kakeru「夜に駆ける」",
            singer: "YOASOBI",
            path: "./assets/music/Yoru ni Kakeru「夜に駆ける」 - YOASOBI.mp3",
            image: "./assets/img/intothenight.jpg",
        },
        {
            name: "AI MỚI LÀ KẺ XẤU XA",
            singer: "MCK",
            path: "./assets/music/AI MỚI LÀ KẺ XẤU XA - RPT MCK.mp3",
            image: "./assets/img/aimoilakexauxa.jpg",
        },
        {
            name: "Super Rare",
            singer: "Epik High (에픽하이) ft. Wonstein, pH-1",
            path: "./assets/music/Super Rare - Epik High (에픽하이) ft. Wonstein, pH-1.mp3",
            image: "./assets/img/superrare.jpg",
        },
        {
            name: "그 해 우리는(Our Beloved Summer)",
            singer: "10CM - 서랍",
            path: "./assets/music/그 해 우리는(Our Beloved Summer) - 10CM.mp3",
            image: "./assets/img/그 해 우리는(Our Beloved Summer).jpg",
        },
        {
            name: "IF YOU",
            singer: "BIGBANG",
            path: "./assets/music/TOUR REPORT 'IF YOU' - BIGBANG.mp3",
            image: "./assets/img/ifyou.jpg",
        },
        {
            name: "디오 괜찮아도 괜찮아 (That's okay)",
            singer: "D.O.",
            path: "./assets/music/디오 괜찮아도 괜찮아 (That's okay) - D.O..mp3",
            image: "./assets/img/thatokay.jpg",
        },
        {
            name: "Đánh Mất Em (丢了你)",
            singer: "Tỉnh Lung (井胧)",
            path: "./assets/music/Đánh Mất Em - Tỉnh Lung.mp3",
            image: "./assets/img/danhmatem.jpg",
        },
        {
            name: "Đáp Án (答案)",
            singer: "Phương Vũ Kiệt (方宇杰)",
            path: "./assets/music/Đáp Án - Phương Vũ Kiệt.mp3",
            image: "./assets/img/dapan.jpg",
        },
        {
            name: "Đem cô độc coi như bữa tối",
            singer: "Tỉnh Lung (井胧)",
            path: "./assets/music/Đem cô độc coi như bữa tối - Tỉnh Lung.mp3",
            image: "./assets/img/tinhlung.jpg",
        },
        {
            name: "Đợi em tan học (等你下課)",
            singer: "Jay Chou & Dương Thụy Đại (周杰倫 & 楊瑞代)",
            path: "./assets/music/Đợi em tan học - Jay Chou & Dương Thụy Đại.mp3",
            image: "./assets/img/doiemtanhoc.jpg",
        },
        {
            name: "Sứ Thanh Hoa",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Sứ Thanh Hoa - Châu Kiệt Luân.mp3",
            image: "./assets/img/suthanhhoa.jpg",
        },
        {
            name: "Thiên lý chi ngoại (Far away)",
            singer: "Châu Kiệt Luân ft. Phí Ngọc Thanh",
            path: "./assets/music/Thiên lý chi ngoại (Far away) - Châu Kiệt Luân ft. Phí Ngọc Thanh.mp3",
            image: "./assets/img/thienlychingoai.jpg",
        },
        {
            name: "Tóc Như Tuyết",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Tóc như tuyết - Châu Kiệt Luân.mp3",
            image: "./assets/img/tocnhutuyet.jpg",
        },
        {
            name: "Dạ khúc",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Châu Kiệt Luân - Dạ khúc.mp3",
            image: "./assets/img/artworks-000081520650-555wiw-t500x500.jpg",
        },
        {
            name: "Hương Lúa",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Fragrant Rice - Hương Lúa.mp3",
            image: "./assets/img/huongluachaukietluan.jpg",
        },
        {
            name: "HOME SWEET HOME",
            singer: "G-DRAGON (feat. TAEYANG & DAESUNG)",
            path: "./assets/music/HOME SWEET HOME - G. DRAGON (feat. TAEYANG & DAESUNG).mp3",
            image: "./assets/img/homesweethome.jpg",
        },
        {
            name: "무제(無題) (Untitled, 2014)",
            singer: "G-DRAGON",
            path: "./assets/music/무제(無題) (Untitled, 2014) - G. DRAGON.mp3",
            image: "./assets/img/untitled.jpg",
        },
        {
            name: "안녕히 (Adios)",
            singer: "Hoody (후디) - (Feat. GRAY)",
            path: "./assets/music/안녕히 (Adios) - Hoody (후디) (Feat. GRAY).mp3",
            image: "./assets/img/adios.jpg",
        },
        {
            name: "No Make Up(노메이크업)",
            singer: "Zion.T(자이언티)",
            path: "./assets/music/No Make Up(노메이크업) - Zion.T.mp3",
            image: "./assets/img/nomakeup.jpg",
        },
        {
            name: "YOU",
            singer: "JISOO",
            path: "./assets/music/YOU - JISOO.mp3",
            image: "./assets/img/jisoo.jpg",
        },
        {
            name: "Say it",
            singer: "LuHan (鹿晗)",
            path: "./assets/music/Say it - LuHan鹿晗.mp3",
            image: "./assets/img/sayit.jpg",
        },
        {
            name: "Skin to Skin",
            singer: "LuHan (鹿晗)",
            path: "./assets/music/Skin to Skin - LuHan鹿晗.mp3",
            image: "./assets/img/skintoskin.jpg",
        },
        {
            name: "WHAT IF I SAID",
            singer: "LuHan (鹿晗)",
            path: "./assets/music/WHAT IF I SAID - LuHan鹿晗.mp3",
            image: "./assets/img/whatifisaid.jpg",
        },
        {
            name: "Ly Nhân Sầu",
            singer: "Lý Viên Kiệt",
            path: "./assets/music/Ly Nhân Sầu - Lý Viên Kiệt.mp3",
            image: "./assets/img/lynhansau.jpg",
        },
        {
            name: "Yours",
            singer: "Raiden X CHANYEOL (Feat. LeeHi, CHANGMO)",
            path: "./assets/music/Yours - Raiden X CHANYEOL (Feat. LeeHi, CHANGMO).mp3",
            image: "./assets/img/yours.jpg",
        },
        {
            name: "Tô Mạc Già",
            singer: "Trương Hiểu Đường",
            path: "./assets/music/Tô Mạc Già - Trương Hiểu Đường.mp3",
            image: "./assets/img/tomacgia.jpg",
        },
        {
            name: "Obsession",
            singer: "민니(MINNIE) (Feat. TEN of WayV)",
            path: "./assets/music/Obsession - 민니(MINNIE) (Feat. TEN of WayV).mp3",
            image: "./assets/img/minnie.jpg",
        },
        {
            name: "Blue",
            singer: "Bolbbalgan4 (볼빨간사춘기)",
            path: "./assets/music/Blue - Bolbbalgan4.mp3",
            image: "./assets/img/blue.jpg",
        },
        {
            name: "慢慢 (Slow Motion)",
            singer: "LuHan (鹿晗)",
            path: "./assets/music/慢慢  Slow Motion - 鹿晗LuHan.mp3",
            image: "./assets/img/slowmotion.jpg",
        },
        {
            name: "Your Song (acoustic ver. Live)",
            singer: "Luhan",
            path: "./assets/music/Your Song (acoustic ver. Live) - Luhan.mp3",
            image: "./assets/img/luhan.jpg",
        },
        {
            name: "Glorious",
            singer: "Macklemore (feat. Skylar Grey)",
            path: "./assets/music/Glorious - Macklemore (feat. Skylar Grey).mp3",
            image: "./assets/img/glorious.jpg",
        },
        {
            name: "Stitches",
            singer: "Shawn Mendes",
            path: "./assets/music/Stitches - Shawn Mendes.mp3",
            image: "./assets/img/stitches.jpg",
        },
        {
            name: "Treat You Better",
            singer: "Shawn Mendes",
            path: "./assets/music/Treat You Better - Shawn Mendes.mp3",
            image: "./assets/img/treatyoubetter.png",
        },
        {
            name: "Mama Said",
            singer: "Lukas Graham",
            path: "./assets/music/Mama Said - Lukas Graham.mp3",
            image: "./assets/img/mamasaid.jpg",
        },
        {
            name: "7 Years",
            singer: "Lukas Graham",
            path: "./assets/music/7 Years - Lukas Graham.mp3",
            image: "./assets/img/7years.jpg",
        },
        {
            name: "These Days (Cover)",
            singer: "Bars and Melody",
            path: "./assets/music/These Days (COVER) - Bars and Melody.mp3",
            image: "./assets/img/barandmelody.jpg",
        },
        {
            name: "Ai",
            singer: "DSK",
            path: "./assets/music/Ai - DSK.mp3",
            image: "./assets/img/DSK.jpg",
        },
        {
            name: "Omakase",
            singer: "ATARASHII GAKKO!",
            path: "./assets/music/Omakase - ATARASHII GAKKO!.mp3",
            image: "./assets/img/omakase.jpg",
        },
        {
            name: "Biết rõ vẫn khó đi",
            singer: "DSK",
            path: "./assets/music/Biết rõ vẫn khó đi - DSK.mp3",
            image: "./assets/img/bietrokhovandi.jpg",
        },
        {
            name: "Ngày tàn",
            singer: "DSK",
            path: "./assets/music/NGÀY TÀN ( LIVE AT KONG 13-11-2017 ) - DSK.mp3",
            image: "./assets/img/ngaytan.jpg",
        },
        {
            name: "FAN CỦA TAO",
            singer: "DSK",
            path: "./assets/music/FAN CỦA TAO - DSK.mp3",
            image: "./assets/img/fancuatao.jpg",
        },
        {
            name: "Matsuri",
            singer: "Fujii Kaze",
            path: "./assets/music/Matsuri - Fujii Kaze.mp3",
            image: "./assets/img/matsuri.jpg",
        },
        {
            name: "Hà Nội Của Bố",
            singer: "Tamka PKL",
            path: "./assets/music/Hà Nội Của Bố - Tamka PKL.mp3",
            image: "./assets/img/hanoicuabo.jpg",
        },
        {
            name: "NOAH (Prod. GroovyRoom)",
            singer: "HAON (feat. 박재범, Hoody)",
            path: "./assets/music/NOAH - HAON (feat. 박재범, Hoody) (Prod. GroovyRoom).mp3",
            image: "./assets/img/noah.jpg",
        },
        {
            name: "Lớn rồi",
            singer: "DSK",
            path: "./assets/music/Lớn rồi - DSK.mp3",
            image: "./assets/img/lonroi.jpg",
        },
        {
            name: "Happy For You",
            singer: "Lukas Graham (feat. Vũ.)",
            path: "./assets/music/Happy For You - Lukas Graham (feat. Vũ.).mp3",
            image: "./assets/img/happyforyou.jpg",
        },
        {
            name: "Sunflower",
            singer: "Post Malone, Swae Lee",
            path: "./assets/music/Sunflower (Spider Man Into the Spider Verse) - Post Malone, Swae Lee.mp3",
            image: "./assets/img/sunflower.jpg",
        },
        {
            name: "Some Love",
            singer: "DSK",
            path: "./assets/music/Some Love - DSK.mp3",
            image: "./assets/img/somelove.jpg",
        },
        {
            name: "Đá tan",
            singer: "Ngọt",
            path: "./assets/music/Đá tan.mp3",
            image: "./assets/img/ngotalbum.jpg",
        },
        {
            name: "Để Nó Đến",
            singer: "Ngọt",
            path: "./assets/music/Để Nó Đến.mp3",
            image: "./assets/img/albumngot.jpg",
        },
        {
            name: "Mascara",
            singer: "Chillies x BLAZE",
            path: "./assets/music/Mascara - Chillies x BLAZE.mp3",
            image: "./assets/img/artworks-0TgqMvfcpchuvLRQ-AKVScw-t500x500.jpg",
        },
        {
            name: "Mất Tích",
            singer: "Ngọt",
            path: "./assets/music/Mất Tích.mp3",
            image: "./assets/img/ngotalbum.jpg",
        },
        {
            name: "Mưa Giữa Bài (với Nân)",
            singer: "Thắng",
            path: "./assets/music/Mưa Giữa Bài (với Nân).mp3",
            image: "./assets/img/muagiuabai.jpg",
        },
        {
            name: "(tôi) ĐI TRÚ ĐÔNG",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - (tôi) ĐI TRÚ ĐÔNG.mp3",
            image: "./assets/img/toiditrudong.jpg",
        },
        {
            name: "Be Cool",
            singer: "Ngọt",
            path: "./assets/music/Ngot - Be Cool.mp3",
            image: "./assets/img/becoool.jpg",
        },
        {
            name: "EM CÓ CHẮC KHÔNG (-) (bài ca rebound)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - EM CÓ CHẮC KHÔNG (-) (bài ca rebound).mp3",
            image: "./assets/img/meumao.jpg",
        },
        {
            name: "Kẻ thù",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Kẻ thù.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "Khắp Xung Quanh",
            singer: "Ngọt",
            path: "./assets/music/Ngot - Khắp Xung Quanh.mp3",
            image: "./assets/img/khapxungquanh.jpg",
        },
        {
            name: "Kho báu",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Kho báu.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "MẾU MÁO (T.T)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - MẾU MÁO (T.T).mp3",
            image: "./assets/img/meumao.jpg",
        },
        {
            name: "Tìm Người Nhà",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Tìm Người Nhà.mp3",
            image: "./assets/img/timnguoinha.jpg",
        },
        {
            name: "Vì Ai",
            singer: "Ngọt",
            path: "./assets/music/Ngot - Vì Ai.mp3",
            image: "./assets/img/viaingot.jpg",
        },
        {
            name: "Xanh",
            singer: "Ngọt",
            path: "./assets/music/Ngot - Xanh.mp3",
            image: "./assets/img/viaingot.jpg",
        },
        {
            name: "Nó (với Datmaniac)",
            singer: "Thắng",
            path: "./assets/music/Nó (với Datmaniac).mp3",
            image: "./assets/img/nongot.jpg",
        },
        {
            name: "Nước Mắt Em Lau Bằng Tình Yêu Mới",
            singer: "Da LAB ft. Tóc Tiên",
            path: "./assets/music/Nước Mắt Em Lau Bằng Tình Yêu Mới - Da LAB.mp3",
            image: "./assets/img/nuocmatemlaubangtinhyeumoi.jpg",
        },
        {
            name: "THẰNG ĐIÊN",
            singer: "JUSTATEE x PHƯƠNG LY",
            path: "./assets/music/THẰNG ĐIÊN - JUSTATEE x PHƯƠNG LY.mp3",
            image: "./assets/img/thdien.jpg",
        },
        {
            name: "CÓ AI THƯƠNG EM NHƯ ANH (#CATENA)",
            singer: "Tóc Tiên ft. Touliver",
            path: "./assets/music/Tóc Tiên - CÓ AI THƯƠNG EM NHƯ ANH.mp3",
            image: "./assets/img/catena.jpg",
        },
        {
            name: "Vùng Ký Ức",
            singer: "Chillies",
            path: "./assets/music/Vùng Ký Ức - Chillies.mp3",
            image: "./assets/img/vungkyuc.jpg",
        },
        {
            name: "In The Name Of Love",
            singer: "Martin Garrix & Bebe Rexha",
            path: "./assets/music/Martin Garrix & Bebe Rexha - In The Name Of Love.mp3",
            image: "./assets/img/inthenameoflove.jpeg",
        },
        {
            name: "Wake Me Up",
            singer: "Avicii",
            path: "./assets/music/Avicii - Wake Me Up.mp3",
            image: "./assets/img/wakemeup.jpg",
        },
        {
            name: "Closer",
            singer: "The Chainsmokers",
            path: "./assets/music/Closer - The Chainsmokers ft. Halsey.mp3",
            image: "./assets/img/closer.png",
        },
        {
            name: "Friend Of Mine",
            singer: "Avicii ft. Vargas & Lagola",
            path: "./assets/music/Friend Of Mine - Avicii ft. Vargas & Lagola.mp3",
            image: "./assets/img/friendofmine.jpg",
        },
        {
            name: "Lonely Together",
            singer: "Avicii ft. Rita Ora",
            path: "./assets/music/Lonely Together - Avicii ft. Rita Ora.mp3",
            image: "./assets/img/lonelytogether.jpg",
        },
        {
            name: "Sunset Jesus",
            singer: "Avicii",
            path: "./assets/music/Sunset Jesus - Avicii.mp3",
            image: "./assets/img/sunsetjesus.jpg",
        },
        {
            name: "Fades Away (Tribute Concert Version)",
            singer: "Avicii ft. MishCatt",
            path: "./assets/music/Fades Away (Tribute Concert Version at Friends Arena, Stockholm, 2019) - MishCatt.mp3",
            image: "./assets/img/fadesaway.jpg",
        },
        {
            name: "It Ain't Me",
            singer: "Kygo, Selena Gomez",
            path: "./assets/music/It Ain't Me - Kygo, Selena Gomez.mp3",
            image: "./assets/img/itaintme.png",
        },
        {
            name: "Father",
            singer: "Dongmakgol girl",
            path: "./assets/music/Father - Dongmakgol girl.mp3",
            image: "./assets/img/dongmakgol.jpg",
        },
        {
            name: "Lost Stars",
            singer: "Adam Levine",
            path: "./assets/music/Lost Stars - Adam Levine.mp3",
            image: "./assets/img/loststars.jpg",
        },
        {
            name: "2U (Cover)",
            singer: "BTS Jungkook",
            path: "./assets/music/2U (Cover) - BTS Jungkook.mp3",
            image: "./assets/img/jk2u.jpg",
        },
        {
            name: "Sing For You",
            singer: "EXO",
            path: "./assets/music/Sing For You - EXO.mp3",
            image: "./assets/img/singforyou.jpg",
        },
        {
            name: "탕! (TANG!)",
            singer: "MINO",
            path: "./assets/music/탕! (TANG!) - MINO.mp3",
            image: "./assets/img/tang.jpg",
        },
        {
            name: "We don't talk together (Prod. SUGA)",
            singer: "헤이즈 (Heize) (Feat. 기리보이 (Giriboy))",
            path: "./assets/music/We don't talk together - 헤이즈 (Heize) (Feat. 기리보이 (Giriboy)) (Prod. SUGA).mp3",
            image: "./assets/img/wedonttalktogether.jpg",
        },
        {
            name: "Temporary",
            singer: "Eminem (feat. Skylar Grey)",
            path: "./assets/music/Temporary - Eminem (feat. Skylar Grey).mp3",
            image: "./assets/img/temporary.jpg",
        },
        {
            name: "Phonecert (폰서트)",
            singer: "10CM (십센치) x Hoàng Dũng",
            path: "./assets/music/[XHTDRLX3] Phonecert (폰서트) - 10CM (십센치) x Hoàng Dũng.mp3",
            image: "./assets/img/phonecert.jpg",
        },
        {
            name: "Chiều Hồ Tây",
            singer: "Thắng",
            path: "./assets/music/07 Chiều Hồ Tây.mp3",
            image: "./assets/img/suyt2.jpg",
        },
        {
            name: "Leo Đèo",
            singer: "Thắng",
            path: "./assets/music/08 Leo Đèo.mp3",
            image: "./assets/img/suyt2.jpg",
        },
        {
            name: "Chuyện Thường",
            singer: "Thắng",
            path: "./assets/music/09 Chuyện Thường.mp3",
            image: "./assets/img/suyt2.jpg",
        },
        {
            name: "60m Vuông",
            singer: "Thắng",
            path: "./assets/music/60m Vuông.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "100%",
            singer: "Thắng",
            path: "./assets/music/100_.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Rolling in the Deep",
            singer: "Adele",
            path: "./assets/music/Adele - Rolling in the Deep.mp3",
            image: "./assets/img/rolllinginthedeeep.jpg",
        },
        {
            name: "Someone Like You",
            singer: "Adele",
            path: "./assets/music/Adele - Someone Like You.mp3",
            image: "./assets/img/someonelikeyou.png",
        },
        {
            name: "All I Want for Christmas Is You",
            singer: "Mariah Carey",
            path: "./assets/music/All I Want for Christmas Is You - Mariah Carey (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273c0862332847213b151ffab31.jpg",
        },
        {
            name: "Anh Sẽ Đón Em",
            singer: "Nguyên (với Trang)",
            path: "./assets/music/ANH SẼ ĐÓN EM (với Trang) - Nguyên.mp3",
            image: "./assets/img/anhseodonem.jpg",
        },
        {
            name: "Nothin' On You",
            singer: "B.o.B (feat. Bruno Mars)",
            path: "./assets/music/B.o.B - Nothin' On You (feat. Bruno Mars) [Official Video].mp3",
            image: "./assets/img/nothinonyou.jpg",
        },
        {
            name: "As Long As You Love Me",
            singer: "Backstreet Boys",
            path: "./assets/music/Backstreet Boys - As Long As You Love Me (Lyrics).mp3",
            image: "./assets/img/Backstreetboys.jpg",
        },
        {
            name: "Bartender",
            singer: "Ngọt",
            path: "./assets/music/Bartender - Ngọt.mp3",
            image: "./assets/img/1c8cabbba81ecb81f2ddd1c49dfe2846.jpg",
        },
        {
            name: "How Deep Is Your Love",
            singer: "Bee Gees",
            path: "./assets/music/Bee Gees - How Deep Is Your Love (Official Video).mp3",
            image: "./assets/img/imageaaaaaaaaaaaaaaaaaaa.jpg",
        },
        {
            name: "Biệt khúc chờ nhau",
            singer: "Đan Trường, Triệu Vy",
            path: "./assets/music/Biệt khúc chờ nhau ( phim Tân dòng sông ly biệt) - Đan Trường - Triệu Vy - Năm 2001.mp3",
            image: "./assets/img/maxresdefault123123123123123.jpg",
        },
        {
            name: "All Rise",
            singer: "Blue",
            path: "./assets/music/Blue - All Rise.mp3",
            image: "./assets/img/onelove.jpg",
        },
        {
            name: "Sorry Seems To Be The Hardest Word",
            singer: "Blue, Elton John",
            path: "./assets/music/Blue, Elton John - Sorry Seems To Be The Hardest Word (Radio Edit).mp3",
            image: "./assets/img/onelove.jpg",
        },
        {
            name: "Count on Me",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - Count on Me (Official Lyric Video).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "Grenade",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - Grenade (Lyrics).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "It Will Rain",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - It Will Rain (Lyrics).mp3",
            image: "./assets/img/itwillrain.jpg",
        },
        {
            name: "Just The Way You Are",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - Just The Way You Are (Lyrics).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "Marry You",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - Marry You (Official Lyric Video).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "Runaway Baby",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - Runaway Baby (Official Lyric Video).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "The Lazy Song",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - The Lazy Song (Lyrics).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "When I Was Your Man",
            singer: "Bruno Mars",
            path: "./assets/music/Bruno Mars - When I Was Your Man.mp3",
            image: "./assets/img/wheniwasyourman.jpg",
        },
        {
            name: "Bức Tường Ngăn Cách Hai Ta",
            singer: "Emcee L ft. Only C, Minh Tốc & Lam",
            path: "./assets/music/Bức Tường Ngăn Cách Hai Ta - Emcee L ft. Only C, Minh Tốc & Lam (Official MV).mp3",
            image: "./assets/img/buctuongngancachhaita.jpg",
        },
        {
            name: "Can't Hold Us",
            singer: "Macklemore & Ryan Lewis (feat. Ray Dalton)",
            path: "./assets/music/Can't Hold Us - Macklemore & Ryan Lewis (feat. Ray Dalton).mp3",
            image: "./assets/img/canholdus.jpg",
        },
        {
            name: "Marvin Gaye",
            singer: "Charlie Puth ft. Meghan Trainor",
            path: "./assets/music/Charlie Puth - Marvin Gaye (Lyrics) ft. Meghan Trainor.mp3",
            image: "./assets/img/chalieputh.jpg",
        },
        {
            name: "Chạy Về Thành Phố Đêm",
            singer: "Emcee L ft. OgeNus & Changg",
            path: "./assets/music/Chạy Về Thành Phố Đêm - Emcee L ft. OgeNus & Changg (Official MV).mp3",
            image: "./assets/img/767ccc0a68a574f8cbf66a90dc4815f6.jpg",
        },
        {
            name: "Cheating On You",
            singer: "Charlie Puth",
            path: "./assets/music/Cheating On You - Charlie Puth (Lyrics).mp3",
            image: "./assets/img/chalieputh.jpg",
        },
        {
            name: "Con Cá Con Chim",
            singer: "Da LAB",
            path: "./assets/music/Con Cá Con Chim - Da LAB (Official MV).mp3",
            image: "./assets/img/concaconchim.jpg",
        },
        {
            name: "Thanh Xuân",
            singer: "Da LAB",
            path: "./assets/music/Da LAB - Thanh Xuân (Official Music Video).mp3",
            image: "./assets/img/thanhxuan.jpg",
        },
        {
            name: "Đêm Hôm Qua",
            singer: "Ngọt",
            path: "./assets/music/Đêm Hôm Qua.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "double take",
            singer: "dhruv",
            path: "./assets/music/dhruv  double take (Lyrics).mp3",
            image: "./assets/img/doubletake.jpg",
        },
        {
            name: "Trăng Hoa Mây Mưa",
            singer: "Donald Gold",
            path: "./assets/music/Donald Gold - Trăng Hoa Mây Mưa.mp3",
            image: "./assets/img/tranghoamaymua.jpg",
        },
        {
            name: "Photograph",
            singer: "Ed Sheeran",
            path: "./assets/music/Ed Sheeran - Photograph (Lyrics).mp3",
            image: "./assets/img/photograpth.jpg",
        },
        {
            name: "The Monster",
            singer: "Eminem ft. Rihanna",
            path: "./assets/music/Eminem - The Monster ft. Rihanna (Audio).mp3",
            image: "./assets/img/monster.jpg",
        },
        {
            name: "Everytime We Touch",
            singer: "Cascada",
            path: "./assets/music/Everytime We Touch - Cascada.mp3",
            image: "./assets/img/everytimewetouch.jpg",
        },
        {
            name: "Lemon Tree",
            singer: "Fools Garden",
            path: "./assets/music/Fools Garden - Lemon Tree (Official HD Video).mp3",
            image: "./assets/img/images123as23123.jpg",
        },
        {
            name: "Anyone Of Us (Stupid Mistake)",
            singer: "Gareth Gates",
            path: "./assets/music/Gareth Gates - Anyone Of Us (Stupid Mistake).mp3",
            image: "./assets/img/anyoneofus.jpg",
        },
        {
            name: "Me, Myself & I",
            singer: "G-Eazy X Bebe Rexha",
            path: "./assets/music/G-Eazy X Bebe Rexha - Me, Myself & I (Official Audio).mp3",
            image: "./assets/img/artworks-cyG375e67XOlNzb6-z4QKOQ-t500x500.jpg",
        },
        {
            name: "Gieo",
            singer: "Ngọt",
            path: "./assets/music/Gieo.mp3",
            image: "./assets/img/gieo.jpg",
        },
        {
            name: "Good Time",
            singer: "Carly Rae Jepsen & Owl City",
            path: "./assets/music/Good Time.mp3",
            image: "./assets/img/goodtime.jpg",
        },
        {
            name: "Stereo Hearts",
            singer: "Gym Class Heroes ft. Adam Levine",
            path: "./assets/music/Gym Class Heroes- Stereo Hearts ft. Adam Levine [OFFICIAL VIDEO].mp3",
            image: "./assets/img/stereohearts.jpg",
        },
        {
            name: "HandClap",
            singer: "Fitz and the Tantrums",
            path: "./assets/music/HandClap - Fitz and the Tantrums [LYRICS].mp3",
            image: "./assets/img/imagesacgb3453.jpg",
        },
        {
            name: "Hello Vietnam",
            singer: "Pham Quynh Anh",
            path: "./assets/music/Hello Vietnam - Pham Quynh Anh (Lyrics).mp3",
            image: "./assets/img/hellovietnam.jpg",
        },
        {
            name: "Hoá Ra Là",
            singer: "Thắng (ft. Wala) ",
            path: "./assets/music/Hoá Ra Là (feat. Wala).mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Hôn Lễ Của Em",
            singer: "Trọng Nhân & Tiểu Mỹ",
            path: "./assets/music/Hôn lễ của em - Trọng Nhân - Tiểu Mỹ ( Full version ).mp3",
            image: "./assets/img/honlecuacem.jpg",
        },
        {
            name: "You're Beautiful",
            singer: "James Blunt",
            path: "./assets/music/James Blunt - You're Beautiful (Lyrics).mp3",
            image: "./assets/img/71ygOTEk9gL._UF1000,1000_QL80_.jpg",
        },
        {
            name: "Tell Me That You Love Me",
            singer: "James Smith",
            path: "./assets/music/James Smith - Tell Me That You Love Me.mp3",
            image: "./assets/img/ab67616d0000b273f69d13a2b91adb353bc01cc9.jpg",
        },
        {
            name: "I'm Yours",
            singer: "Jason Mraz",
            path: "./assets/music/Jason Mraz - I'm Yours (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273125b1a330b6f6100ab19dbed.jpg",
        },
        {
            name: "Lucky",
            singer: "Jason Mraz",
            path: "./assets/music/Jason Mraz - Lucky.mp3",
            image: "./assets/img/ab67616d0000b273125b1a330b6f6100ab19dbed.jpg",
        },
        {
            name: "comethru",
            singer: "Jeremy Zucker",
            path: "./assets/music/Jeremy Zucker - comethru (Official Video).mp3",
            image: "./assets/img/comethru.jpg",
        },
        {
            name: "Because You Live",
            singer: "Jesse McCartney",
            path: "./assets/music/Jesse McCartney - Because You Live.mp3",
            image: "./assets/img/ab67616d0000b273d487ded7a1bd3453e30be852.jpg",
        },
        {
            name: "Leavin'",
            singer: "Jesse McCartney",
            path: "./assets/music/Jesse McCartney - Leavin'.mp3",
            image: "./assets/img/ab67616d0000b273d487ded7a1bd3453e30be852.jpg",
        },
        {
            name: "All of Me",
            singer: "John Legend",
            path: "./assets/music/John Legend - All of Me (Lyrics).mp3",
            image: "./assets/img/artworks-000104911037-tjuc7x-t1080x1080.jpg",
        },
        {
            name: "Love Me Again",
            singer: "John Newman",
            path: "./assets/music/John Newman - Love Me Again.mp3",
            image: "./assets/img/ab67616d0000b273b2b035bd876b7ed9ffd63fa9.jpg",
        },
        {
            name: "Anh Không Muốn Bất Công Với Em",
            singer: "Ưng Hoàng Phúc ft. HAT",
            path: "./assets/music/Anh Không Muốn Bất Công Với Em - Ưng Hoàng Phúc ft. HAT.mp3",
            image: "./assets/img/anhkhongmuonabtcongvoicem.jpg",
        },
        {
            name: "Lấy Chồng Sớm Làm Gì (Ballad Version)",
            singer: "HuyR ft. Tuấn Cry",
            path: "./assets/music/Lấy Chồng Sớm Làm Gì (Ballad Version) - HuyR ft. Tuấn Cry.mp3",
            image: "./assets/img/9433410bd35dbe537d1c1dc83564f9bf.jpg",
        },
        {
            name: "Mỗi Người Một Nơi",
            singer: "Ưng Hoàng Phúc ft. Thu Thủy",
            path: "./assets/music/Mỗi Người Một Nơi - Ưng Hoàng Phúc ft. Thu Thủy.mp3",
            image: "./assets/img/981d64ae1b458692cb20ff6ad3045589.jpg",
        },
        {
            name: "Tiếp Đất (prod. Vantacrow)",
            singer: "Low G ft. Thắng - Rap Nhà Làm",
            path: "./assets/music/Tiếp Đất (prod. Vantacrow) - Low G ft. Thắng - Rap Nhà Làm.mp3",
            image: "./assets/img/tiepdat.jpg",
        },
        {
            name: "Lovin' you",
            singer: "東方神起",
            path: "./assets/music/東方神起 - Lovin' you.mp3",
            image: "./assets/img/lovingyou.jpg",
        },
        {
            name: "Mistletoe",
            singer: "Justin Bieber",
            path: "./assets/music/Justin Bieber - Mistletoe (Official Music Video).mp3",
            image: "./assets/img/ab67616d0000b273af0aff7f601df9ed6d2d531d.jpg",
        },
        {
            name: "King of Drill",
            singer: "O Buồn ft @xuanpacdontlie",
            path: "./assets/music/King of Drill - O Buồn ft @xuanpacdontlie.mp3",
            image: "./assets/img/kingofdrill.jpg",
        },
        {
            name: "Die With A Smile",
            singer: "Lady Gaga, Bruno Mars",
            path: "./assets/music/Lady Gaga, Bruno Mars - Die With A Smile (Lyrics).mp3",
            image: "./assets/img/diewithasmile.jpg",
        },
        {
            name: "Paris In The Rain",
            singer: "Lauv",
            path: "./assets/music/Lauv - Paris In The Rain (Lyric Video).mp3",
            image: "./assets/img/parisintherain.jpg",
        },
        {
            name: "Someone You Loved",
            singer: "Lewis Capaldi",
            path: "./assets/music/Lewis Capaldi - Someone You Loved (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273fc2101e6889d6ce9025f85f2.jpg",
        },
        {
            name: "Little Do You Know",
            singer: "Alex & Sierra",
            path: "./assets/music/Little Do You Know - Alex & Sierra.mp3",
            image: "./assets/img/images12e1e1e1e11.jpg",
        },
        {
            name: "Oops",
            singer: "Little Mix ft. Charlie Puth",
            path: "./assets/music/Little Mix - Oops ft. Charlie Puth.mp3",
            image: "./assets/img/artworks-000199549829-0fewsq-t500x500.jpg",
        },
        {
            name: "Locked Away",
            singer: "R. City ft. Adam Levine",
            path: "./assets/music/Locked Away.mp3",
            image: "./assets/img/artworks-000132703480-5gy79o-t500x500.jpg",
        },
        {
            name: "Back to You",
            singer: "Louis Tomlinson ft. Bebe Rexha, Digital Farm Animals",
            path: "./assets/music/Louis Tomlinson - Back to You (Official Video) ft. Bebe Rexha, Digital Farm Animals.mp3",
            image: "./assets/img/ab67616d0000b27354093d957087572352c4ce47.jpg",
        },
        {
            name: "Our Tomorrow",
            singer: "Luhan",
            path: "./assets/music/LuHan - Our Tomorrow [Back to 20s OST] (CHI-PIN-ENG) Lyrics.mp3",
            image: "./assets/img/ourtomorrow.jpg",
        },
        {
            name: "Tian Mi Mi",
            singer: "Luhan (鹿晗)",
            path: "./assets/music/Luhan (鹿晗)  Tian Mi Mi (甜蜜蜜) Chinese-Pinyin-English Lyrics.mp3",
            image: "./assets/img/tianmimi.jpg",
        },
        {
            name: "Love Someone",
            singer: "Lukas Graham",
            path: "./assets/music/Lukas Graham - Love Someone [Official Music Video].mp3",
            image: "./assets/img/ab67616d0000b27304872b5f9c717fd2626f5058.jpg",
        },
        {
            name: "Payphone",
            singer: "Maroon 5, Wiz Khalifa",
            path: "./assets/music/Maroon 5, Wiz Khalifa  Payphone (Lyrics).mp3",
            image: "./assets/img/payphone.jpg",
        },
        {
            name: "Mashup HÔN LỄ CỦA EM x NGÀY EM ĐẸP NHẤT",
            singer: "KOALAOKE, BÁO BERRY, CAO BỒI LANG, CẬU TƯ LÀNH",
            path: "./assets/music/Mashup- HÔN LỄ CỦA EM x NGÀY EM ĐẸP NHẤT - KOALAOKE, BÁO BERRY, CAO BỒI LANG, CẬU TƯ LÀNH.mp3",
            image: "./assets/img/4ea57a32be32feb99215dc37b8f57332.jpg",
        },
        {
            name: "Mất Thời Gian",
            singer: "Ngọt",
            path: "./assets/music/Mất Thời Gian.mp3",
            image: "./assets/img/caidautien.jpg",
        },
        {
            name: "You Are Not Alone",
            singer: "Michael Jackson",
            path: "./assets/music/Michael Jackson  You Are Not Alone (Lyrics).mp3",
            image: "./assets/img/artworks-000005576294-ogwsvv-t1080x1080.jpg",
        },
        {
            name: "Heal the World",
            singer: "Michael Jackson",
            path: "./assets/music/Michael Jackson- Heal the World(Lyrics).mp3",
            image: "./assets/img/artworks-000005576294-ogwsvv-t1080x1080.jpg",
        },
        {
            name: "Fairy Tale 童话",
            singer: "Michael Wong 光良",
            path: "./assets/music/Michael Wong 光良 Fairy Tale 童话 Tong Hua .mp3",
            image: "./assets/img/tunghua.jpg",
        },
        {
            name: "La la la",
            singer: "Naughty Boy ft. Sam Smith",
            path: "./assets/music/Naughty Boy - La la la ft. Sam Smith (Lyrics).mp3",
            image: "./assets/img/lalalal.jpg",
        },
        {
            name: "(bé)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - (bé).mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "(sau đây là) DỰ BÁO THỜI TIẾT (cho các vùng vào ngày mai)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - (sau đây là) DỰ BÁO THỜI TIẾT (cho các vùng vào ngày mai).mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "04 Thap Huong 05 Hoa Vang",
            singer: "Ngọt ft. Quyền Thiện Đắc",
            path: "./assets/music/Ngọt - 04 Thap Huong 05 Hoa Vang (ft. Quyền Thiện Đắc).mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "À Ơi",
            singer: "Ngọt",
            path: "./assets/music/Ngot - À Ơi.mp3",
            image: "./assets/img/ngot.jpg",
        },
        {
            name: "Cá hồi",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Cá hồi.mp3",
            image: "./assets/img/ngot.jpg",
        },
        {
            name: "Drama Queen",
            singer: "Ngọt",
            path: "./assets/music/Ngot - Drama Queen.mp3",
            image: "./assets/img/ngot.jpg",
        },
        {
            name: "GIẢ VỜ",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - GIẢ VỜ.mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "HẾT THỜI",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - HẾT THỜI.mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "Mèo hoang",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Mèo hoang.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "Một ngày không mưa",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Một ngày không mưa.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "VÉ ĐI THIÊN ĐƯỜNG (một chiều)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - VÉ ĐI THIÊN ĐƯỜNG (một chiều).mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "Xin cho tôi",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Xin cho tôi.mp3",
            image: "./assets/img/kethungot.jpg",
        },
        {
            name: "One Call Away",
            singer: "Charlie Puth",
            path: "./assets/music/One Call Away - Charlie Puth (Lyrics).mp3",
            image: "./assets/img/chalieputh.jpg",
        },
        {
            name: "One More Night",
            singer: "Maroon 5",
            path: "./assets/music/One More Night.mp3",
            image: "./assets/img/imagesmore9.jpg",
        },
        {
            name: "One Thing",
            singer: "One Direction",
            path: "./assets/music/One Thing.mp3",
            image: "./assets/img/onething.jpg",
        },
        {
            name: "Counting Stars",
            singer: "OneRepublic",
            path: "./assets/music/OneRepublic - Counting Stars.mp3",
            image: "./assets/img/ab67616d0000b273e80e7dbce3996a1ae5967751.jpg",
        },
        {
            name: "High Hopes",
            singer: "Panic! At the Disco",
            path: "./assets/music/Panic! At the Disco - High Hopes (Lyrics).mp3",
            image: "./assets/img/highhope.jpg",
        },
        {
            name: "Me and My Broken Heart",
            singer: "Rixton",
            path: "./assets/music/Rixton - Me and My Broken Heart.mp3",
            image: "./assets/img/images12312312312.jpg",
        },
        {
            name: "When You Say Nothing At All",
            singer: "Ronan Keating",
            path: "./assets/music/Ronan Keating - When You Say Nothing At All.mp3",
            image: "./assets/img/imagesaaaaaaaaaaaaaaa2.jpg",
        },
        {
            name: "RU MÌNH",
            singer: "Ngọt",
            path: "./assets/music/RU MÌNH.mp3",
            image: "./assets/img/album3.jpg",
        },
        {
            name: "I'm Not The Only One",
            singer: "Sam Smith",
            path: "./assets/music/Sam Smith - I'm Not The Only One (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273523537cfc94201b8a173d923.jpg",
        },
        {
            name: "Santa Tell Me",
            singer: "Ariana Grande",
            path: "./assets/music/Santa Tell Me (Naughty Version).mp3",
            image: "./assets/img/aaaaaaaaaaaaaaaaaabzzz.jpg",
        },
        {
            name: "Eenie Meenie",
            singer: "Sean Kingston, Justin Bieber",
            path: "./assets/music/Sean Kingston, Justin Bieber - Eenie Meenie (Lyrics).mp3",
            image: "./assets/img/imagesaazzzz.jpg",
        },
        {
            name: "Take Me To Your Heart",
            singer: "Michael Learns To Rock",
            path: "./assets/music/Take Me To Your Heart - Michael Learns To Rock (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273c466b12078cfe69e89d78864.jpg",
        },
        {
            name: "Talking to the Moon",
            singer: "Bruno Mars",
            path: "./assets/music/Talking to the Moon - Bruno Mars (Lyrics).mp3",
            image: "./assets/img/brunomars.jpg",
        },
        {
            name: "That Girl",
            singer: "Olly Murs",
            path: "./assets/music/That Girl.mp3",
            image: "./assets/img/ab67616d0000b2735afe7a379f1e12b5ed7a7b98.jpg",
        },
        {
            name: "The Nights",
            singer: "Avicii (Cover by AngieN.)",
            path: "./assets/music/The Nights - Avicii ( Cover by AngieN.).mp3",
            image: "./assets/img/maxresdefault.jpg",
        },
        {
            name: "Superheroes",
            singer: "The Script",
            path: "./assets/music/The Script - Superheroes (Official Video).mp3",
            image: "./assets/img/maxresdefaultbnggngngn.jpg",
        },
        {
            name: "Hong Kong",
            singer: "The Weeknd (feat. 王菲季候風)",
            path: "./assets/music/The Weeknd - Hong Kong (feat. 王菲季候風) (Official Music Video).mp3",
            image: "./assets/img/artworks-WDGylA0hDyWWrXSz-y8vgoQ-t500x500.jpg",
        },
        {
            name: "Tiêu Dao Tuyệt Nhất逍遥最好 (Ost Như Ý Cát Tường)",
            singer: "Trương Tây",
            path: "./assets/music/Tiêu Dao Tuyệt Nhất逍遥最好-Trương Tây (Ost Như Ý Cát Tường).mp3",
            image: "./assets/img/avatars-HNqVBNDHbUfSOfWb-8PHYoQ-t240x240.jpg",
        },
        {
            name: "Only Love",
            singer: "Trademark",
            path: "./assets/music/Trademark - Only Love - (Official Video).mp3",
            image: "./assets/img/51tf07E8ZvL._UF894,1000_QL80_.jpg",
        },
        {
            name: "Và Thế Giới Đã Mất Đi Một Người Cô Đơn",
            singer: "Marzuz",
            path: "./assets/music/Và Thế Giới Đã Mất Đi Một Người Cô Đơn.mp3",
            image: "./assets/img/9205986d16241add29e789065190a7ad.jpg",
        },
        {
            name: "Versace on the Floor",
            singer: "Bruno Mars",
            path: "./assets/music/Versace on the Floor - Bruno Mars (2016) Lyrics.mp3",
            image: "./assets/img/ab67616d0000b273c903a07b07abc204765d761c.jpg",
        },
        {
            name: "Wavin' Flag",
            singer: "K'naan",
            path: "./assets/music/Wavin' Flag (Coca-Cola Celebration Mix).mp3",
            image: "./assets/img/ab67616d0000b273df7a24da81a6ed2bcdc495cc.jpg",
        },
        {
            name: "Sad Song",
            singer: "We The Kings ft. Elena Coats",
            path: "./assets/music/We The Kings - Sad Song (Lyric Video) ft. Elena Coats.mp3",
            image: "./assets/img/images4222.jpg",
        },
        {
            name: "Fool Again",
            singer: "Westlife",
            path: "./assets/music/Westlife - Fool Again (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "I Lay My Love on You",
            singer: "Westlife",
            path: "./assets/music/Westlife - I Lay My Love on You (Official Video).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "If I Let You Go",
            singer: "Westlife",
            path: "./assets/music/Westlife - If I Let You Go (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "My Love",
            singer: "Westlife",
            path: "./assets/music/Westlife - My Love (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "Nothing's Going to Change My Love For You",
            singer: "Westlife",
            path: "./assets/music/Westlife - Nothing's Going to Change My Love For You (Audio).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "Ngọt x Đen - Một Thời Để Nhớ",
            singer: "Ngọt x Đen",
            path: "./assets/music/Ngọt x Đen - Một Thời Để Nhớ.mp3",
            image: "./assets/img/ngotxdenmotthoidenho.jpg",
        },
        {
            name: "Uptown Girl",
            singer: "Westlife",
            path: "./assets/music/Westlife - Uptown Girl (Lyrics).mp3",
            image: "./assets/img/ab67616d0000b273679cf37a6852e3e0f5f4084a.jpg",
        },
        {
            name: "Whistle",
            singer: "Flo Rida",
            path: "./assets/music/Whistle.mp3",
            image: "./assets/img/artworks-UdznmIWoEyPQLD7c-DqOTiw-t500x500.jpg",
        },
        {
            name: "See You Again",
            singer: "Wiz Khalifa",
            path: "./assets/music/Wiz Khalifa - See You Again (Lyrics).mp3",
            image: "./assets/img/imagesseeyouagauin.jpg",
        },
        {
            name: "Xin Lỗi",
            singer: "Thắng",
            path: "./assets/music/Xin Lỗi.mp3",
            image: "./assets/img/caidautien.jpg",
        },
        {
            name: "Young, Wild & Free",
            singer: "Snoop Dogg & Wiz Khalifa (feat. Bruno Mars)",
            path: "./assets/music/Young, Wild & Free (feat. Bruno Mars).mp3",
            image: "./assets/img/imagesaaaaaaaaaaaazzz.jpg",
        },
        {
            name: "Nature",
            singer: "鹿晗 Luhan",
            path: "./assets/music/鹿晗体会NatureMV LuHan 'Nature' MV 루한 体会Nature체득MV.mp3",
            image: "./assets/img/artworks-000534673245-rsb342-t500x500.jpg",
        },
        {
            name: "Ai Cho Ai",
            singer: "FloD ft. M (Giang Nguyen)",
            path: "./assets/music/AiChoAi - FloD ft. M (Giang Nguyen).mp3",
            image: "./assets/img/aichoai.jpg",
        },
        {
            name: "Ấn Nút Nhớ... Thả Giấc Mơ",
            singer: "Sơn Tùng M-TP",
            path: "./assets/music/Ấn Nút Nhớ... Thả Giấc Mơ.mp3",
            image: "./assets/img/imagesstmtp.jpg",
        },
        {
            name: "Bài Ca Tình Yêu",
            singer: "Đinh Mạnh Ninh",
            path: "./assets/music/Bài Ca Tình Yêu - Đinh Mạnh Ninh.mp3",
            image: "./assets/img/dinhmanhninh.jpg",
        },
        {
            name: "Bình Yên",
            singer: "Vu. ft. Binz",
            path: "./assets/music/binh yên - Vu. ft. Binz.mp3",
            image: "./assets/img/ab67616d0000b2736f76636916ae7d5d930b1656.jpg",
        },
        {
            name: "BỐN CHỮ LẮM",
            singer: "TRÚC NHÂN - TRƯƠNG THẢO NHI",
            path: "./assets/music/BỐN CHỮ LẮM - TRÚC NHÂN - TRƯƠNG THẢO NHI.mp3",
            image: "./assets/img/imagechulams.jpg",
        },
        {
            name: "Buồn Thì Cứ Khóc Đi",
            singer: "Lynk Lee",
            path: "./assets/music/Buồn Thì Cứ Khóc Đi - Lynk Lee.mp3",
            image: "./assets/img/5b36635f9df5c287fe93071590b558f4.jpg",
        },
        {
            name: "Cho Em",
            singer: "Thùy Chi ft. Wanbi Tuấn Anh",
            path: "./assets/music/Cho Em - Thùy Chi ft. Wanbi Tuấn Anh.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Chuyện",
            singer: "Thùy Chi",
            path: "./assets/music/Chuyện - Thùy Chi.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Có Chàng Trai Viết Lên Cây",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Có Chàng Trai Viết Lên Cây - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/phanmanhquynh.jpg",
        },
        {
            name: "Con Đường Hạnh Phúc",
            singer: "Thùy Chi",
            path: "./assets/music/Con Đường Hạnh Phúc - Thùy Chi.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "ĐAU ĐỂ TRƯỞNG THÀNH",
            singer: "ONLYC",
            path: "./assets/music/ĐAU ĐỂ TRƯỞNG THÀNH - ONLYC.mp3",
            image: "./assets/img/ca9d4b6cd6252d7a364c74afabf06958.jpg",
        },
        {
            name: "Ta Cứ Đi Cùng Nhau",
            singer: "Đen",
            path: "./assets/music/Đen - Ta Cứ Đi Cùng Nhau.mp3",
            image: "./assets/img/artworks-iQV6MyEjs49sDhgD-QL6aJw-t500x500.jpg",
        },
        {
            name: "Đi Qua Mùa Hạ",
            singer: "Thái Đinh",
            path: "./assets/music/Đi Qua Mùa Hạ - Thái Đinh.mp3",
            image: "./assets/img/0b6f7ffd316d8d99548917f9111fbb4c.jpg",
        },
        {
            name: "Dù Có Cách Xa",
            singer: "M4U",
            path: "./assets/music/Dù Có Cách Xa.mp3",
            image: "./assets/img/m4unhungayxuaemden.jpg",
        },
        {
            name: "Em À",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Hà Anh Tuấn - Em À.mp3",
            image: "./assets/img/haanhtuan.jpg",
        },
        {
            name: "CHIỀU HÔM ẤY",
            singer: "JayKii",
            path: "./assets/music/JayKii - CHIỀU HÔM ẤY.mp3",
            image: "./assets/img/chieuhomay.jpg",
        },
        {
            name: "Bâng Khuâng",
            singer: "JustaTee",
            path: "./assets/music/JustaTee - Bâng Khuâng.mp3",
            image: "./assets/img/jusssss.jpg",
        },
        {
            name: "Crying Over You",
            singer: "JustaTee, BINZ",
            path: "./assets/music/JUSTATEE, BINZ - crying over you.mp3",
            image: "./assets/img/jusssss.jpg",
        },
        {
            name: "LẶNG",
            singer: "ANH TÀI RHYMASTIC",
            path: "./assets/music/LẶNG - ANH TÀI RHYMASTIC.mp3",
            image: "./assets/img/rhymastic.jpg",
        },
        {
            name: "Linh Cáo - Mân Côi",
            singer: "Linh Cáo",
            path: "./assets/music/Linh Cáo - Mân Côi.mp3",
            image: "./assets/img/images.jpg",
        },
        {
            name: "LỜI NÓI DỐI CHÂN THẬT",
            singer: "JustaTee x Kimmese x Touliver",
            path: "./assets/music/LỜI NÓI DỐI CHÂN THẬT - JustaTee x Kimmese x Touliver.mp3",
            image: "./assets/img/jusssss.jpg",
        },
        {
            name: "Mơ",
            singer: "Vũ Cát Tường",
            path: "./assets/music/Mơ - Vũ Cát Tường.mp3",
            image: "./assets/img/28781a3ad7724ae57deeede3abf2f6db.jpg",
        },
        {
            name: "Mưa",
            singer: "Thùy Chi - M4U Band",
            path: "./assets/music/Mưa - Thùy Chi - M4U Band.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Mưa Rơi Lặng Thầm",
            singer: "M4U",
            path: "./assets/music/Mưa Rơi Lặng Thầm.mp3",
            image: "./assets/img/m4unhungayxuaemden.jpg",
        },
        {
            name: "Mưa Trên Phố Bay Xa",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Mưa Trên Phố Bay Xa - Thùy Chi ft. M4U.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "REAL LOVE",
            singer: "MỸ ANH, KHẮC HƯNG",
            path: "./assets/music/MỸ ANH x KHẮC HƯNG - REAL LOVE.mp3",
            image: "./assets/img/realolovce.jpg",
        },
        {
            name: "HẸN ƯỚC TỪ HƯ VÔ",
            singer: "MỸ TÂM",
            path: "./assets/music/MỸ TÂM - HẸN ƯỚC TỪ HƯ VÔ.mp3",
            image: "./assets/img/ab67616d0000b273a97c8b7dcb20c796540ffed2.jpg",
        },
        {
            name: "Như ngày xưa em đến",
            singer: "M4U",
            path: "./assets/music/Như ngày xưa em đến - M4U.mp3",
            image: "./assets/img/m4unhungayxuaemden.jpg",
        },
        {
            name: "Nước Ngoài",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Nước Ngoài - Hà Anh Tuấn.mp3",
            image: "./assets/img/haanhtuan.jpg",
        },
        {
            name: "Phía Cuối Con Đường",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Phía Cuối Con Đường - Thùy Chi ft. M4U.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Phố Không Em",
            singer: "Thái Đinh",
            path: "./assets/music/Phố Không Em - Thái Đinh.mp3",
            image: "./assets/img/0b6f7ffd316d8d99548917f9111fbb4c.jpg",
        },
        {
            name: "Sao Cha Không",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Sao Cha Không.mp3",
            image: "./assets/img/phanmanhquynh.jpg",
        },
        {
            name: "Sau Lời Từ Khước",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Sau Lời Từ Khước - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/phanmanhquynh.jpg",
        },
        {
            name: "Tan Biến",
            singer: "M4U ft. Nguyễn Hải Phong",
            path: "./assets/music/Tan Biến M4U ft Nguyễn Hải Phong.mp3",
            image: "./assets/img/m4unhungayxuaemden.jpg",
        },
        {
            name: "Just Can't Get Enough",
            singer: "The Black Eyed Peas",
            path: "./assets/music/The Black Eyed Peas - Just Can't Get Enough.mp3",
            image: "./assets/img/imagesaaaaaaaaaa2.png",
        },
        {
            name: "Trời Giấu Trời Mang Đi",
            singer: "Amee",
            path: "./assets/music/trời giấu trời mang đi.mp3",
            image: "./assets/img/9d9648688a40aecb85f8b70ebe21e82e.jpg",
        },
        {
            name: "Từ đó",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Từ đó - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/phanmanhquynh.jpg",
        },
        {
            name: "Phút Ban Đầu",
            singer: "Vũ.",
            path: "./assets/music/Vũ. - Phút Ban Đầu.mp3",
            image: "./assets/img/vuvuvuvu.jpg",
        },
        {
            name: "Dành Hết Xuân Thì Để Chờ Nhau",
            singer: "Vũ. ft. Hà Anh Tuấn",
            path: "./assets/music/Vũ. ft. Hà Anh Tuấn - Dành Hết Xuân Thì Để Chờ Nhau.mp3",
            image: "./assets/img/vuvuvuvu.jpg",
        },
        {
            name: "Xe Đạp",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Xe Đạp - Thùy Chi ft. M4U.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Chờ Ngày Mưa Tan",
            singer: "Noo Phước Thịnh ft. Tony Việt",
            path: "./assets/music/Chờ Ngày Mưa Tan.mp3",
            image: "./assets/img/noo.jpg",
        },
        {
            name: "Cũng Đành Thôi",
            singer: "Đức Phúc",
            path: "./assets/music/Cũng Đành Thôi.mp3",
            image: "./assets/img/ducphuc.jpg",
        },
        {
            name: "Dành Cho Em",
            singer: "Hoàng Tôn",
            path: "./assets/music/Dành Cho Em.mp3",
            image: "./assets/img/hoangton.jpg",
        },
        {
            name: "ĐÔNG KIẾM EM",
            singer: "Vũ.",
            path: "./assets/music/ĐÔNG KIẾM EM - Vũ. (Original).mp3",
            image: "./assets/img/vuvuvuvu.jpg",
        },
        {
            name: "Em Không Quay Về",
            singer: "Hoàng Tôn ft. YanBi",
            path: "./assets/music/Em Không Quay Về (feat. YanBi).mp3",
            image: "./assets/img/hoangton.jpg",
        },
        {
            name: "Gạt Đi Nước Mắt",
            singer: "Noo Phước Thịnh ft. Tony Việt",
            path: "./assets/music/Gạt Đi Nước Mắt.mp3",
            image: "./assets/img/noo.jpg",
        },
        {
            name: "Hết Thương Cạn Nhớ",
            singer: "Đức Phúc",
            path: "./assets/music/Hết Thương Cạn Nhớ - Đức Phúc.mp3",
            image: "./assets/img/ducphuc.jpg",
        },
        {
            name: "LẠ LÙNG",
            singer: "Vũ.",
            path: "./assets/music/LẠ LÙNG - Vũ..mp3",
            image: "./assets/img/vuvuvuvu.jpg",
        },
        {
            name: "MÌNH YÊU NHAU YÊU NHAU BÌNH YÊN THÔI",
            singer: "Đinh Hương ft. Hà Anh Tuấn",
            path: "./assets/music/MÌNH YÊU NHAU YÊU NHAU BÌNH YÊN THÔI - Đinh Hương ft. Hà Anh Tuấn.mp3",
            image: "./assets/img/1b352fa8373feb08c631eb7a4f7cfb02_1494299663.jpg",
        },
        {
            name: "Mơ",
            singer: "Trịnh Thăng Bình",
            path: "./assets/music/Mơ.mp3",
            image: "./assets/img/trinhthangbinh.jpg",
        },
        {
            name: "Môn Đăng Hô Đôi",
            singer: "Trịnh Thăng Bình",
            path: "./assets/music/Môn Đăng Hô Đôi - Trịnh Thăng Bình.mp3",
            image: "./assets/img/trinhthangbinh.jpg",
        },
        {
            name: "Nhớ Em",
            singer: "Minh Vương M4U",
            path: "./assets/music/Nhớ Em - Minh Vương M4U.mp3",
            image: "./assets/img/minhvuong.jpg",
        },
        {
            name: "Phố Không Mùa",
            singer: "Bùi Anh Tuấn",
            path: "./assets/music/Phố Không Mùa.mp3",
            image: "./assets/img/037cf5d1ebd07c3fca99224e177cdd50_1454296519.jpg",
        },
        {
            name: "Nến Và Hoa",
            singer: "Rhymastic",
            path: "./assets/music/Rhymastic - Nến Và Hoa (Official Audio).mp3",
            image: "./assets/img/nenvahoa.jpg",
        },
        {
            name: "Thanh Tân",
            singer: "VƯƠNG BÌNH ft. THÙY CHI",
            path: "./assets/music/Thanh Tân - VƯƠNG BÌNH ft. THÙY CHI.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Và Thế Là Hết (Lalala Version 2)",
            singer: "Soobin Hoàng Sơn",
            path: "./assets/music/Và Thế Là Hết (Lalala Version 2) - Soobin Hoàng Sơn - Official Lyrics Video.mp3",
            image: "./assets/img/vathelahet2.jpg",
        },
        {
            name: "Yêu 1",
            singer: "Rhymastic",
            path: "./assets/music/Yêu 1 - Rhymastic.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Yêu 2",
            singer: "Rhymastic",
            path: "./assets/music/Yêu 2 - Rhymastic.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Yêu 3",
            singer: "Rhymastic",
            path: "./assets/music/Yêu 3 - Rhymastic.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Yêu 4",
            singer: "Rhymastic",
            path: "./assets/music/Yêu 4 - Rhymastic.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Yêu 5",
            singer: "Rhymastic",
            path: "./assets/music/YÊU 5 - Rhymastic.mp3",
            image: "./assets/img/yeu5.jpg",
        },
        {
            name: "눈, 코, 입 (Eyes Nose Lips)",
            singer: "TaeYang",
            path: "./assets/music/눈, 코, 입 (Eyes Nose Lips).mp3",
            image: "./assets/img/matmuimoi.jpg",
        },
        {
            name: "Numb Little Bug (Piano Version Video)",
            singer: "Em Beihold",
            path: "./assets/music/Numb Little Bug (Piano Version Video) - Em Beihold.mp3",
            image: "./assets/img/numblittlebug.png",
        },
        {
            name: "Adventure Of A Lifetime (Audien Remix)",
            singer: "Coldplay",
            path: "./assets/music/Adventure Of A Lifetime (Audien Remix) - Coldplay.mp3",
            image: "./assets/img/adventureoflifetime.jpg",
        },
        {
            name: "Sunny",
            singer: "Boney M.",
            path: "./assets/music/Sunny - Boney M..mp3",
            image: "./assets/img/sunny.jpg",
        },
        {
            name: "Một Đường Nở Hoa 路生花",
            singer: "Ôn Dịch Tâm - 温奕心",
            path: "./assets/music/Một Đường Nở Hoa - Ôn Dịch Tâm.mp3",
            image: "./assets/img/motduongnohoa.jpg",
        },
        {
            name: "Lonely",
            singer: "BOL4(볼빨간사춘기)",
            path: "./assets/music/Lonely - BOL4.mp3",
            image: "./assets/img/lonelybol4.jpg",
        },
        {
            name: "Senbonzakura (Kurousa Cover)",
            singer: "Lindsey Stirling",
            path: "./assets/music/Senbonzakura (Kurousa Cover) - Lindsey Stirling.mp3",
            image: "./assets/img/senbonzakura.jpg",
        },
        {
            name: "Cheri, Cheri Lady (Nexeri & Summer Vibes Remix)",
            singer: "Modern Talking",
            path: "./assets/music/Cheri, Cheri Lady (Nexeri & Summer Vibes Remix) - Modern Talking.mp3",
            image: "./assets/img/chericherilady.jpg",
        },
        {
            name: "Fortnight ",
            singer: "Taylor Swift (feat. Post Malone)",
            path: "./assets/music/Fortnight - Taylor Swift (feat. Post Malone).mp3",
            image: "./assets/img/fortnight.png",
        },
        {
            name: "Truy Lùng Bảo Vật",
            singer: "24k.Right (feat. Sofia)",
            path: "./assets/music/Truy Lùng Bảo Vật - 24k.Right (feat. Sofia).mp3",
            image: "./assets/img/truylungbauvat.jpg",
        },
        {
            name: "SAD!",
            singer: "XXXTENTACION",
            path: "./assets/music/SAD! - XXXTENTACION.mp3",
            image: "./assets/img/sad.jpg",
        },
        {
            name: "Everybody Dies In Their Nightmares",
            singer: "XXXTENTACION",
            path: "./assets/music/Everybody Dies In Their Nightmares - XXXTENTACION.mp3",
            image: "./assets/img/everybodydiesintheirnightmares.jpg",
        },
        {
            name: "One Love",
            singer: "Blue",
            path: "./assets/music/One Love - Blue.mp3",
            image: "./assets/img/onelove.jpg",
        },
        {
            name: "I Want It That Way",
            singer: "Backstreet Boys",
            path: "./assets/music/I Want It That Way - Backstreet Boys.mp3",
            image: "./assets/img/Backstreetboys.jpg",
        },
        {
            name: "Ngày Lang Thang",
            singer: "Đen ft. JGKiD ft. Dr.Quang",
            path: "./assets/music/Ngày Lang Thang - Đen ft. JGKiD ft. Dr.Quang.mp3",
            image: "./assets/img/ngaylangthang.jpg",
        },
        {
            name: "All for You",
            singer: "Cool",
            path: "./assets/music/All for You - Cool.mp3",
            image: "./assets/img/allforyou.jpg",
        },
        {
            name: "Aloha",
            singer: "Cool",
            path: "./assets/music/Aloha - Cool.mp3",
            image: "./assets/img/aloha.jpg",
        },
        {
            name: "두근거려 (Beautiful) (From Drama 'EXO NEXT DOOR')",
            singer: "BAEKHYUN 백현",
            path: "./assets/music/BAEKHYUN 백현 '두근거려 (Beautiful)' (From Drama 'EXO NEXT DOOR').mp3",
            image: "./assets/img/beautifulbaekhuyn.jpg",
        },
        {
            name: "Because I'm Stupid",
            singer: "SS501",
            path: "./assets/music/Because I'm Stupid.mp3",
            image: "./assets/img/vuonsaobang.jpg",
        },
        {
            name: "Don't Say Goodbye",
            singer: "Davichi",
            path: "./assets/music/Davichi - Don't Say Goodbye.mp3",
            image: "./assets/img/donsaygutbai.jpg",
        },
        {
            name: "으르렁 (Growl)",
            singer: "EXO 엑소",
            path: "./assets/music/EXO 엑소 '으르렁 (Growl)'.mp3",
            image: "./assets/img/growl.jpg",
        },
        {
            name: "Fiction",
            singer: "BEAST",
            path: "./assets/music/Fiction - BEAST.mp3",
            image: "./assets/img/fiction.jpg",
        },
        {
            name: "On Rainy Days (비가 오는 날엔)",
            singer: "BEAST",
            path: "./assets/music/On Rainy Days (비가 오는 날엔) - BEAST.mp3",
            image: "./assets/img/onrainyday.jpg",
        },
        {
            name: "Stressed Out (Tomsize Remix)",
            singer: "Twenty One Pilots",
            path: "./assets/music/Twenty One Pilots - Stressed Out (Tomsize Remix).mp3",
            image: "./assets/img/stressedout.jpg",
        },
        {
            name: "봄여름가을겨울 (Still Life)",
            singer: "BIGBANG",
            path: "./assets/music/BIGBANG - '봄여름가을겨울 (Still Life)'.mp3",
            image: "./assets/img/stilllife.jpg",
        },
        {
            name: "Black Swan",
            singer: "BTS",
            path: "./assets/music/Black Swan.mp3",
            image: "./assets/img/blackswanbts.jpg",
        },
        {
            name: "불장난 (PLAYING WITH FIRE)",
            singer: "BLACKPINK",
            path: "./assets/music/BLACKPINK - '불장난 (PLAYING WITH FIRE)'.mp3",
            image: "./assets/img/playingwithfirebp.jpg",
        },
        {
            name: "Blood Sweat & Tears",
            singer: "BTS",
            path: "./assets/music/Blood Sweat & Tears.mp3",
            image: "./assets/img/bloodsweatandtears.jpg",
        },
        {
            name: "Blueming Live (2019 IU Tour Concert 'Love, poem')",
            singer: "IU",
            path: "./assets/music/Blueming Live Clip (2019 IU Tour Concert 'Love, poem').mp3",
            image: "./assets/img/bluemingiu.jpg",
        },
        {
            name: "Boy",
            singer: "EXID",
            path: "./assets/music/Boy.mp3",
            image: "./assets/img/boyexid.jpg",
        },
        {
            name: "The Truth Untold (전하지 못한 진심)",
            singer: "BTS",
            path: "./assets/music/BTS - The Truth Untold (전하지 못한 진심).mp3",
            image: "./assets/img/thetruthuntold.jpg",
        },
        {
            name: "Dynamite",
            singer: "BTS",
            path: "./assets/music/BTS (방탄소년단) 'Dynamite'.mp3",
            image: "./assets/img/dynamite.jpg",
        },
        {
            name: "봄날 (Spring Day)",
            singer: "BTS",
            path: "./assets/music/BTS (방탄소년단) '봄날 (Spring Day)'.mp3",
            image: "./assets/img/sringday.jpg",
        },
        {
            name: "For Life",
            singer: "EXO",
            path: "./assets/music/EXO 엑소 'For Life'.mp3",
            image: "./assets/img/forlifeexo.jpg",
        },
        {
            name: "Lotto",
            singer: "EXO",
            path: "./assets/music/EXO 엑소 'Lotto'.mp3",
            image: "./assets/img/lottoexo.jpg",
        },
        {
            name: "Tempo",
            singer: "EXO",
            path: "./assets/music/EXO 엑소 'Tempo'.mp3",
            image: "./assets/img/tempoexo.jpg",
        },
        {
            name: "FAKE LOVE",
            singer: "BTS",
            path: "./assets/music/FAKE LOVE.mp3",
            image: "./assets/img/FAKELOVE.jpg",
        },
        {
            name: "Go Go",
            singer: "BTS",
            path: "./assets/music/Go Go.mp3",
            image: "./assets/img/gogo.jpg",
        },
        {
            name: "GODS",
            singer: "NewJeans (뉴진스)",
            path: "./assets/music/GODS ft. NewJeans (뉴진스).mp3",
            image: "./assets/img/gods.jpg",
        },
        {
            name: "Not Spring, Love, or Cherry Blossoms",
            singer: "IU, HIGH4",
            path: "./assets/music/HIGH4, IU(하이포, 아이유) _ Not Spring, Love, or Cherry Blossoms(봄,사랑,벚꽃 말고).mp3",
            image: "./assets/img/notspringloveorcherryblossoms.jpg",
        },
        {
            name: "I NEED U",
            singer: "BTS",
            path: "./assets/music/I NEED U.mp3",
            image: "./assets/img/fa43e2d174f2a01a27d3a5cdfd249e49.jpg",
        },
        {
            name: "BBIBBI",
            singer: "IU",
            path: "./assets/music/IU(아이유) _ BBIBBI(삐삐).mp3",
            image: "./assets/img/bbibbi.jpg",
        },
        {
            name: "eight",
            singer: "IU, SUGA of BTS",
            path: "./assets/music/IU(아이유) _ eight(에잇) (Prod.&Feat. SUGA of BTS).mp3",
            image: "./assets/img/eight.jpg",
        },
        {
            name: "Palette",
            singer: "IU, G-DRAGON",
            path: "./assets/music/IU(아이유) _ Palette(팔레트) (Feat. G-DRAGON).mp3",
            image: "./assets/img/palette.jpg",
        },
        {
            name: "New Jeans",
            singer: "NewJeans (뉴진스)",
            path: "./assets/music/New Jeans.mp3",
            image: "./assets/img/NewJeans.jpg",
        },
        {
            name: "러시안 룰렛 (Russian Roulette)",
            singer: "Red Velvet (레드벨벳)",
            path: "./assets/music/Red Velvet 레드벨벳 '러시안 룰렛 (Russian Roulette)'.mp3",
            image: "./assets/img/russianroulette.jpg",
        },
        {
            name: "Feel Special",
            singer: "TWICE",
            path: "./assets/music/TWICE -Feel Special.mp3",
            image: "./assets/img/e87a65d30a22c4f9a1eee70eda159c52.jpg",
        },
        {
            name: "Like OOH-AHH",
            singer: "TWICE",
            path: "./assets/music/TWICE -Like OOH-AHH(OOH-AHH하게).mp3",
            image: "./assets/img/likeooahhh.jpg",
        },
        {
            name: "FOOL",
            singer: "WINNER",
            path: "./assets/music/WINNER - 'FOOL'.mp3",
            image: "./assets/img/fool.jpg",
        },
        {
            name: "붉은 노을 (Sunset Glow)",
            singer: "BIGBANG",
            path: "./assets/music/붉은 노을 (Sunset Glow).mp3",
            image: "./assets/img/sunsetglowbb.jpg",
        },
        {
            name: "Dancing King",
            singer: "유재석 X EXO",
            path: "./assets/music/유재석 X EXO 'Dancing King'.mp3",
            image: "./assets/img/dancingking.jpg",
        },
        {
            name: "Y (Please Tell Me Why)",
            singer: "Free Style",
            path: "./assets/music/Y (Please Tell Me Why).mp3",
            image: "./assets/img/pleasetellmewhy.jpg",
        },
        {
            name: "비도 오고 그래서 You, Clouds, Rain",
            singer: "Heize feat. 신용재 Shin Yong Jae",
            path: "./assets/music/비도 오고 그래서 You, Clouds, Rain (Feat. 신용재 Shin Yong Jae).mp3",
            image: "./assets/img/youcouldsrain.jpg",
        },
        {
            name: "Stand By Me",
            singer: "SS501",
            path: "./assets/music/Stand By Me.mp3",
            image: "./assets/img/vuonsaobang.jpg",
        },
        {
            name: "blue",
            singer: "yung kai",
            path: "./assets/music/yung kai - blue.mp3",
            image: "./assets/img/blueyungkai.jpg",
        },
        {
            name: "Túy Âm",
            singer: "Xesi x Masew x Nhatnguyen",
            path: "./assets/music/Túy Âm - Xesi x Masew x Nhatnguyen.mp3",
            image: "./assets/img/tuyam.jpg",
        },
        {
            name: "You Be Love",
            singer: "Avicii ft. Billy Raffoul",
            path: "./assets/music/You Be Love - Avicii ft. Billy Raffoul.mp3",
            image: "./assets/img/youbelove.jpg",
        },
        {
            name: "MẸ YÊU CON",
            singer: "Nhà TINH HOA",
            path: "./assets/music/MẸ YÊU CON - Nhà TINH HOA.mp3",
            image: "./assets/img/meyeucon.jpg",
        },
        {
            name: "Nguyễn Văn Mười",
            singer: "MCK",
            path: "./assets/music/Nguyễn Văn Mười - MCK.mp3",
            image: "./assets/img/nguyenvanmuoi.jpg",
        },
        {
            name: "Không Cần Lo Cho Tao",
            singer: "MCK",
            path: "./assets/music/Không Cần Lo Cho Tao - MCK.mp3",
            image: "./assets/img/khongcanlochotao.jpg",
        },
        {
            name: "Maps",
            singer: "Maroon 5",
            path: "./assets/music/Maroon 5 - Maps.mp3",
            image: "./assets/img/maps.jpg",
        },
        {
            name: "Còn Gì Đẹp Hơn (Mưa Đỏ OST)",
            singer: "Nguyễn Hùng",
            path: "./assets/music/Còn Gì Đẹp Hơn (Mưa Đỏ Original Soundtrack) - Nguyễn Hùng.mp3",
            image: "./assets/img/congidephon.png",
        },
        {
            name: "Feel so cold",
            singer: "Carpetman",
            path: "./assets/music/Feel so cold - Carpetman.mp3",
            image: "./assets/img/carpetman.jpg",
        },
        {
            name: "Nếu Như Ta Chẳng Còn",
            singer: "MCK (ft. A$AP Ướt Mi)",
            path: "./assets/music/Nếu Như Ta Chẳng Còn - MCK (ft. A$AP Ướt Mi).mp3",
            image: "./assets/img/neunhutachangcon.png",
        },
        {
            name: "What Does It Mean To You",
            singer: "Carpetman",
            path: "./assets/music/What Does It Mean To You - Carpetman.mp3",
            image: "./assets/img/carpetman.jpg",
        },
        {
            name: "You Will Never Know It",
            singer: "Carpetman",
            path: "./assets/music/You Will Never Know It - Carpetman.mp3",
            image: "./assets/img/carpetman.jpg",
        },
        {
            name: "Upgrade",
            singer: "Steve Medea",
            path: "./assets/music/Upgrade - Steve Medea.mp3",
            image: "./assets/img/upgrade.jpg",
        },
        {
            name: "Thịnh Vượng Việt Nam Sáng Ngời (A80)",
            singer: "Nhiều Nghệ sỹ",
            path: "./assets/music/Thịnh Vượng Việt Nam Sáng Ngời (A80) - Nhiều Nghệ sỹ.mp3",
            image: "./assets/img/a80.webp",
        },
        {
            name: "Thịnh Vượng Việt Nam Sáng Ngời",
            singer: "Buitruonglinh",
            path: "./assets/music/Thịnh Vượng Việt Nam Sáng Ngời - Buitruonglinh.mp3",
            image: "./assets/img/ttvnsn.jpg",
        },
        {
            name: "MỘT NGÀY NÀO ĐÓ",
            singer: "HOÀNG DŨNG (feat. ĐEN & BẠN NHẠC)",
            path: "./assets/music/MỘT NGÀY NÀO ĐÓ - HOÀNG DŨNG (feat. ĐEN & BẠN NHẠC).mp3",
            image: "./assets/img/motngaynaodo.webp",
        },
        {
            name: "NẾU MỘT NGÀY CHÚNG TA KHÔNG CÒN GẶP",
            singer: "DICK (ft. 2CAN)",
            path: "./assets/music/NẾU MỘT NGÀY CHÚNG TA KHÔNG CÒN GẶP - DICK ft. 2CAN.mp3",
            image: "./assets/img/neumotngaychungtakhongcongap.jpg",
        },
        {
            name: "Tựa Vào Vai Anh",
            singer: "Khánh Phương",
            path: "./assets/music/Tựa Vào Vai Anh - Khánh Phương.mp3",
            image: "./assets/img/tuavaovaianh.jpg",
        },
        {
            name: "차차차 (CHA CHA CHA)",
            singer: "Vince (feat. G-DRAGON)",
            path: "./assets/music/차차차 (CHA CHA CHA) - Vince (feat. G. DRAGON).mp3",
            image: "./assets/img/chachacha.jpg",
        },
        {
            name: "Đừng nhìn lại thẳng mặt mà đi",
            singer: "Mikelodic",
            path: "./assets/music/Đừng nhìn lại thẳng mặt mà đi - Mikelodic.mp3",
            image: "./assets/img/dungnhinlaithangmatmadi.jpg",
        },
        {
            name: "DẪU CÓ LỖI LẦM",
            singer: "LIÊN MINH PHÁT TÀI",
            path: "./assets/music/DẪU CÓ LỖI LẦM - LIÊN MINH PHÁT TÀI.mp3",
            image: "./assets/img/daucoloilam.jpg",
        },
        {
            name: "Băn Khoăn",
            singer: "Rhymastic ft. Dương Trần Nghĩa",
            path: "./assets/music/Băn Khoăn - Rhymastic, Dương Trần Nghĩa.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Cô Gái Bàn Bên",
            singer: "Đen ft. Lynk Lee",
            path: "./assets/music/Cô Gái Bàn Bên - Đen ft. Lynk Lee.mp3",
            image: "./assets/img/cogaibanben.jpg",
        },
        {
            name: "KÉM DUYÊN",
            singer: "RUM X NIT X MASEW",
            path: "./assets/music/KÉM DUYÊN - RUM X NIT X MASEW.mp3",
            image: "./assets/img/kemduyen.jpg",
        },
        {
            name: "MASHUP LỠ DUYÊN",
            singer: "RUM ft NIT",
            path: "./assets/music/MASHUP LỠ DUYÊN - RUM ft NIT.mp3",
            image: "./assets/img/loduyen.jpg",
        },
        {
            name: "Mắt Biếc",
            singer: "TeA ft. PC (Prod. VoVanDuc)",
            path: "./assets/music/Mắt Biếc - TeA ft. PC (Prod. VoVanDuc).mp3",
            image: "./assets/img/matbiec.jpg",
        },
        {
            name: "LIMBO",
            singer: "keshi",
            path: "./assets/music/LIMBO - keshi.mp3",
            image: "./assets/img/limbo-keshi.jpg",
        },
        {
            name: "Kiss Me Right",
            singer: "keshi",
            path: "./assets/music/Kiss Me Right - keshi.mp3",
            image: "./assets/img/kissmeright.jpg",
        },
        {
            name: "AT LAST",
            singer: "LK",
            path: "./assets/music/AT LAST - LK.mp3",
            image: "./assets/img/atlast.jpg",
        },
        {
            name: "Tháng Tư Là Lời Nói Dối Của Em",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Tháng Tư Là Lời Nói Dối Của Em - Hà Anh Tuấn.mp3",
            image: "./assets/img/thang4laloinoidoicuaem.jpg",
        },
        {
            name: "Những Nơi Em Đi Qua",
            singer: "Lil Kendy ft. Mr.Shyn",
            path: "./assets/music/Những Nơi Em Đi Qua - Lil Kendy ft. Mr.Shyn.mp3",
            image: "./assets/img/nhungnoiemdiqua.jpg",
        },
        {
            name: "Giấc Mơ Có Thật",
            singer: "Lệ Quyên",
            path: "./assets/music/Giấc Mơ Có Thật - Lệ Quyên.mp3",
            image: "./assets/img/giacmocothat.jpg",
        },
        {
            name: "Rasputin",
            singer: "Boney M",
            path: "./assets/music/Rasputin - Boney M..mp3",
            image: "./assets/img/rasputin.jpg",
        },
        {
            name: "Rasputin's Hotel Room Service",
            singer: "Boney M. x Pitbull",
            path: "./assets/music/Rasputin's Hotel Room Service - Boney M. x Pitbull.mp3",
            image: "./assets/img/rasputin.png",
        },
        {
            name: "THIÊN NGỰ NGUYÊN",
            singer: "T9 - prod. NGÔ HẠO [Địa Ngục Trần Gian x Anh Vui REMAKE - Phạm Kỳ]",
            path: "./assets/music/THIÊN NGỰ NGUYÊN - T9 prod. NGÔ HẠO [Địa Ngục Trần Gian x Anh Vui REMAKE - Phạm Kỳ].mp3",
            image: "./assets/img/thienngunguyen.jpg",
        },
        {
            name: "酔いどれ知らず",
            singer: "[GUMI]Kanaria",
            path: "./assets/music/Kanaria - GUMI酔いどれ知らず.mp3",
            image: "./assets/img/gumi.jpg",
        },
        {
            name: "Con kể Ba nghe",
            singer: "Obito",
            path: "./assets/music/Con kể Ba nghe - Obito.mp3",
            image: "./assets/img/conkebanghe.jpg",
        },
        {
            name: "Đánh Đổi",
            singer: "Obito ft. MCK",
            path: "./assets/music/Đánh Đổi - Obito.mp3",
            image: "./assets/img/danhdoi.jpg",
        },
        {
            name: "Đầu Đường Xó Chợ",
            singer: "Obito ft. Lăng LD",
            path: "./assets/music/Đầu Đường Xó Chợ - Obito.mp3",
            image: "./assets/img/dauduongxocho.jpg",
        },
        {
            name: "Sài Gòn ơi",
            singer: "Obito",
            path: "./assets/music/Sài Gòn ơi - Obito.mp3",
            image: "./assets/img/saigonoi.jpg",
        },
        {
            name: "Khi Em Lớn",
            singer: "Orange x Hoàng Dũng",
            path: "./assets/music/Orange x Hoàng Dũng - Khi Em Lớn.mp3",
            image: "./assets/img/bf798a4864294a2591b372e7626466a0.jpg",
        },
        {
            name: "The Nights",
            singer: "Avicii",
            path: "./assets/music/The Nights - Avicii.mp3",
            image: "./assets/img/thenighstavicii.jpg",
        },
        {
            name: "Levels",
            singer: "Avicii",
            path: "./assets/music/Levels - Avicii.mp3",
            image: "./assets/img/levels.jpg",
        },
        {
            name: "TƯƠNG TƯ NÀNG NHÂN VIÊN (GRAB VIỆT 2024)",
            singer: "CCMK x Langtuc0d0n x prod.Nevatrash",
            path: "./assets/music/TƯƠNG TƯ NÀNG NHÂN VIÊN (GRAB VIỆT 2024) - CCMK x Langtuc0d0n x prod.Nevatrash.mp3",
            image: "./assets/img/tuongtunangnhanvien.jpg",
        },
        {
            name: "ĐÁNH CẮP TREND (GRAB VIỆT 2024)",
            singer: "TUẤN ANH GIÓ x TIẾN PỊP x prod.HEADIEBEATZ",
            path: "./assets/music/ĐÁNH CẮP TREND (GRAB VIỆT 2024) - TUẤN ANH GIÓ x TIẾN PỊP x prod.HEADIEBEATZ.mp3",
            image: "./assets/img/danhcaptrend.jpg",
        },
        {
            name: "KHÓ RẼ ĐƯỢC RỒI (GRAB VIỆT 2024)",
            singer: "HAZELINHO x GII x PROD. NXT",
            path: "./assets/music/KHÓ RẼ ĐƯỢC RỒI (GRAB VIỆT 2024) - HAZELINHO x GII x PROD. NXT.mp3",
            image: "./assets/img/khoreduocroi.jpg",
        },
        {
            name: "NGƯỜI TA ĐI BỐC ĐẦU (GRAB VIỆT 2024)",
            singer: "DIÊU BÔNG x SƯƠNG x CCMK x PROD. ZENKEY",
            path: "./assets/music/NGƯỜI TA ĐI BỐC ĐẦU (GRAB VIỆT 2024) - DIÊU BÔNG x SƯƠNG x CCMK x PROD. ZENKEY.mp3",
            image: "./assets/img/nguoitadibocdau.jpg",
        },
        {
            name: "NHẠC DRILL CĂNG NHẤT 2025 (GRAB VIỆT 2024)",
            singer: "HAZELINHO PROD. SUMMERDAYY X TYLERPACK X JAYMOU X LEEKO",
            path: "./assets/music/NHẠC DRILL CĂNG NHẤT 2025 (ANH GRAB ƠI) - HAZELINHO PROD. SUMMERDAYY X TYLERPACK X JAYMOU X LEEKO.mp3",
            image: "./assets/img/nhacdrillcangnhat2025.jpg",
        },
        {
            name: "NHÂN VIÊN QUÁN (GRAB VIỆT 2024)",
            singer: "CẬU PHÁT x NLE MACCA x PROD.RSC ROID",
            path: "./assets/music/NHÂN VIÊN QUÁN (GRAB VIỆT 2024) - CẬU PHÁT x NLE MACCA x PROD.RSC ROID.mp3",
            image: "./assets/img/nhanvienquan.jpg",
        },
        {
            name: "SAY GOẮT PHẮC (GRAB VIỆT 2024)",
            singer: "CCMK x CẬU PHÁT PROD. TRUNGNG",
            path: "./assets/music/SAY GOẮT PHẮC (GRAB VIỆT 2024) - CCMK x CẬU PHÁT PROD. TRUNGNG.mp3",
            image: "./assets/img/saygoatphac.jpg",
        },
        {
            name: "VÉ SỐ CHIỀU NAY (GRAB VIỆT 2024)",
            singer: "HAZEL x GIÓ x PROD. SUMMERDAYY",
            path: "./assets/music/VÉ SỐ CHIỀU NAY (GRAB VIỆT 2024) - HAZEL x GIÓ x PROD. SUMMERDAYY.mp3",
            image: "./assets/img/vesochieunay.jpg",
        },
        {
            name: "Bên Trái",
            singer: "Kiên Trịnh",
            path: "./assets/music/BÊN TRÁI - Kiên Trịnh.mp3",
            image: "./assets/img/bentrai.jpg",
        },
        {
            name: "Cơn Mưa Cuối",
            singer: "JustaTee x Binz",
            path: "./assets/music/Cơn Mưa Cuối - JustaTee x Binz.mp3",
            image: "./assets/img/conmuacuoi.jpg",
        },
        {
            name: "GIỮ ANH CHO NGÀY HÔM QUA",
            singer: "HOÀNG DŨNG feat. RHYMASTIC",
            path: "./assets/music/GIỮ ANH CHO NGÀY HÔM QUA - HOÀNG DŨNG (feat. RHYMASTIC).mp3",
            image: "./assets/img/giuanhchongayhomqua.jpg",
        },
        {
            name: "Khóc Đấy",
            singer: "Thắng",
            path: "./assets/music/Khóc Đấy - Thắng.mp3",
            image: "./assets/img/khocday.png",
        },
        {
            name: "ĐỪNG VỀ TRỄ",
            singer: "LĂNG LD ft. OBITO (prod. Thái Sơn Beatbox)",
            path: "./assets/music/ĐỪNG VỀ TRỄ - LĂNG LD ft. OBITO (prod. Thái Sơn Beatbox).mp3",
            image: "./assets/img/dungvetre.jpg",
        },
        {
            name: "NHÀ TÔI CÓ TREO MỘT LÁ CỜ",
            singer: "DTAP x HÀ ANH TUẤN",
            path: "./assets/music/NHÀ TÔI CÓ TREO MỘT LÁ CỜ - DTAP x HÀ ANH TUẤN.mp3",
            image: "./assets/img/nhatoicotreomotlaco.jpg",
        },
        {
            name: "Panorama",
            singer: "Richie D. ICY x Obito",
            path: "./assets/music/Panorama - Richie D. ICY x Obito.mp3",
            image: "./assets/img/panorama.jpg",
        },
        {
            name: "Xuân Thì",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Xuân Thì - Hà Anh Tuấn.mp3",
            image: "./assets/img/xuanthiHAT.jpg",
        },
        {
            name: "Nắng Ấm Trong Tim",
            singer: "Duongg (prod. by Dadeon)",
            path: "./assets/music/Nắng Ấm Trong Tim - Duongg (prod. by Dadeon).mp3",
            image: "./assets/img/nangamtrongtim.jpg",
        },
        {
            name: "Sâu trong em (Disco remix)",
            singer: "Bích Phương (ft. Bigdaddy)",
            path: "./assets/music/Sâu trong em (Disco remix) - Bích Phương.mp3",
            image: "./assets/img/sautrongemdiscoremix.jpg",
        },
        {
            name: "Hẹn Lần Sau",
            singer: "MAYDAYs",
            path: "./assets/music/Hẹn Lần Sau - MAYDAYs.mp3",
            image: "./assets/img/henlansau.jpg",
        },
        {
            name: "Không Sao Mà, Em Đây Rồi (với Thắng)",
            singer: "Suni ft. Thắng",
            path: "./assets/music/Không Sao Mà, Em Đây Rồi - SUNI (với Thắng).mp3",
            image: "./assets/img/khongsaomaemdayroi.png",
        },
        {
            name: "Ấn Nút Trở Về Nhà (Minionz Remix)",
            singer: "Wxrdie, Sơn Tùng MTP, Đen Vâu, Justatee (Minionz Remix)",
            path: "./assets/music/Ấn Nút Trở Về Nhà - Wxrdie, Sơn Tùng MTP, Đen Vâu, Justatee (Minionz Remix).mp3",
            image: "./assets/img/annuttrovenha.jpg",
        },
        {
            name: "Anh Tin Mình Đã Cho Nhau Một Kỷ Niệm",
            singer: "Thu Thủy, Lương Bằng Quang",
            path: "./assets/music/Anh Tin Mình Đã Cho Nhau Một Kỷ Niệm - Thu Thủy, Lương Bằng Quang.mp3",
            image: "./assets/img/04308df58a31b9c52f0f21773ab3e2cd.jpg",
        },
        {
            name: "hello em có khỏe không",
            singer: "Dfoxie37, Myhoa, Tuann",
            path: "./assets/music/hello em có khỏe không - Dfoxie37 & Myhoa & Tuann.mp3",
            image: "./assets/img/artworks-pzIwE4ueVjUYRK1J-wUS08w-t500x500.jpg",
        },
        {
            name: "Lạ",
            singer: "Đa Sắc ft. Táo",
            path: "./assets/music/Lạ Đa Sắc ft Táo.mp3",
            image: "./assets/img/artworks-000120315274-u5b73v-t500x500.jpg",
        },
        {
            name: "Người theo đuổi ánh sáng",
            singer: "Từ Vi",
            path: "./assets/music/Người theo đuổi ánh sáng - Từ Vi.mp3",
            image: "./assets/img/aaaaaaaaasdawdawwaw.jpg",
        },
        {
            name: "Nước Mắt",
            singer: "V4MEN",
            path: "./assets/music/Nuoc Mat (T.E.A.R) - V4MEN.mp3",
            image: "./assets/img/artworks-000054510471-g6nkz8-t500x500.jpg",
        },
        {
            name: "Ông Trời Làm Tội Anh Chưa",
            singer: "MINH HANH x RASTZ x QNT ft. TUẤN CRY",
            path: "./assets/music/ÔNG TRỜI LÀM TỘI ANH CHƯA - MINH HANH x RASTZ x QNT ft. TUẤN CRY.mp3",
            image: "./assets/img/artworks-LMa1AOSo0X8sNAj7-SBSKoA-t500x500.jpg",
        },
        {
            name: "Lang Thang",
            singer: "Rhymastic",
            path: "./assets/music/Rhymastic - Lang Thang.mp3",
            image: "./assets/img/langthangrhymastic.jpg",
        },
        {
            name: "Vẽ",
            singer: "Vicky Nhung",
            path: "./assets/music/Ve - (Vicky Nhung Cover).mp3",
            image: "./assets/img/vevickynhung.jpg",
        },
        {
            name: "Chúng Ta Của Hiện Tại",
            singer: "Sơn Tùng MTP",
            path: "./assets/music/Chúng Ta Của Hiện Tại - Sơn Tùng MTP.mp3",
            image: "./assets/img/chungtacuahientai.webp",
        },
        {
            name: "Đồng Ý (kết hợp với Thơ Tơ Mơ)",
            singer: "Thắng",
            path: "./assets/music/Đồng Ý - Thắng (kết hợp với Thơ Tơ Mơ).mp3",
            image: "./assets/img/dongy.jpg",
        },
        {
            name: "Đừng Làm Trái Tim Anh Đau",
            singer: "Sơn Tùng MTP",
            path: "./assets/music/Đừng Làm Trái Tim Anh Đau - Sơn Tùng MTP.mp3",
            image: "./assets/img/dunglamtraitimanhdaust.jpg",
        },
        {
            name: "SAO ĐỔI NGÔI",
            singer: "ĐAN TRƯỜNG",
            path: "./assets/music/SAO ĐỔI NGÔI - ĐAN TRƯỜNG.mp3",
            image: "./assets/img/saodoingoi.jpg",
        },
        {
            name: "Đi Về Nhà",
            singer: "Đen x JustaTee",
            path: "./assets/music/Đi Về Nhà - Đen x JustaTee.mp3",
            image: "./assets/img/divenha.jpg",
        },
        {
            name: "Hello Vietnam - Beo Dat May Troi at Suntory Hall",
            singer: "Suntory Hall",
            path: "./assets/music/Hello Vietnam, Beo Dat May Troi at Suntory Hall - Dàn nhạc giao hưởng Hà Nội.mp3",
            image: "./assets/img/hellovietnambeodatmaytroi.jpg",
        },
        {
            name: "Ai Ngoài Anh",
            singer: "VSTRA",
            path: "./assets/music/Ai Ngoài Anh - VSTRA.mp3",
            image: "./assets/img/aingoaianh.jpg",
        },
        {
            name: "Gió",
            singer: "marzuz & WEAN",
            path: "./assets/music/Gió - marzuz & WEAN.mp3",
            image: "./assets/img/giomarzuz.jpg",
        },
        {
            name: "Vì",
            singer: "marzuz ft. justatee",
            path: "./assets/music/vì - marzuz ft. justatee.mp3",
            image: "./assets/img/vimarzuz.jpg",
        },
        {
            name: "Việt Nam Tinh Hoa",
            singer: "Nguyễn Hải Phong",
            path: "./assets/music/Việt Nam Tinh Hoa - Nguyễn Hải Phong.mp3",
            image: "./assets/img/vietnamtinhhoa.jpg",
        },
        {
            name: "Bút Chì Bạc",
            singer: "Thắng",
            path: "./assets/music/Bút Chì Bạc - Thắng.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Căn Gác Lặng",
            singer: "Thắng",
            path: "./assets/music/Căn Gác Lặng - Thắng.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Gội Đầu",
            singer: "Thắng (feat. Hà Lê)",
            path: "./assets/music/Gội Đầu - Thắng (feat. Hà Lê).mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Đã Xem",
            singer: "Thắng",
            path: "./assets/music/Đã Xem - Thắng.mp3",
            image: "./assets/img/daxemthang.jpg",
        },
        {
            name: "Hình Trái Tim",
            singer: "Thắng (với Vũ Thanh Vân)",
            path: "./assets/music/Hình Trái Tim - Thắng (với Vũ Thanh Vân).mp3",
            image: "./assets/img/hinhtraitim.jpg",
        },
        {
            name: "Imma heartbreaker",
            singer: "JustaTee (feat. LK & Emily)",
            path: "./assets/music/Imma heartbreaker - Justatee (feat. LK & Emily).mp3",
            image: "./assets/img/justatee.jpg",
        },
        {
            name: "She Neva Knows",
            singer: "JustaTee",
            path: "./assets/music/She Neva Knows - JustaTee.mp3",
            image: "./assets/img/shenevaknows.jpg",
        },
        {
            name: "Người Nào Đó",
            singer: "JustaTee",
            path: "./assets/music/Người Nào Đó - Justatee.mp3",
            image: "./assets/img/justatee.jpg",
        },
        {
            name: "New New",
            singer: "박재범 Feat. BIG Naughty, 이영지",
            path: "./assets/music/New New - Feat. 박재범, BIG Naughty, 이영지.mp3",
            image: "./assets/img/smtm12final.jpg",
        },
        {
            name: "NGONGIODEMQUATRANGSANGDEMNAY",
            singer: "NGHIÊM TỔNG & TRẦN TIỂU MUỘI - prod. NGÔ HẠO & MAI CẢNH DỊ",
            path: "./assets/music/NGONGIODEMQUATRANGSANGDEMNAY - NGHIÊM TỔNG & TRẦN TIỂU MUỘI (prod. NGÔ HẠO & MAI CẢNH DỊ).mp3",
            image: "./assets/img/NGONGIODEMQUATRANGSANGDEMNAY.jpg",
        },
        {
            name: "Tình Nhân Muôn Kiếp",
            singer: "Thắng",
            path: "./assets/music/Tình Nhân Muôn Kiếp - Thắng.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "mới hôm qua",
            singer: "Grey D",
            path: "./assets/music/mới hôm qua - Grey D.mp3",
            image: "./assets/img/moihomqua.jpg",
        },
        {
            name: "hoá ra…",
            singer: "Grey D",
            path: "./assets/music/hoá ra… - Grey D.mp3",
            image: "./assets/img/hoara.png",
        },
        {
            name: "2010 Pop Mashup (Pop Danthology 2010)",
            singer: "Daniel Kim",
            path: "./assets/music/Pop Danthology 2010 - Daniel Kim.mp3",
            image: "./assets/img/2010popdance.png",
        },
        {
            name: "2011 Pop Mashup (Pop Danthology 2011)",
            singer: "Daniel Kim",
            path: "./assets/music/Pop Danthology 2011 - Daniel Kim.mp3",
            image: "./assets/img/2011popdance.jpg",
        },
        {
            name: "Pop Danthology 2012 - Mashup of 50+ Pop Songs",
            singer: "Daniel Kim",
            path: "./assets/music/Pop Danthology 2012 - Daniel Kim.mp3",
            image: "./assets/img/2012popdance.jpg",
        },
        {
            name: "Pop Danthology 2013 - Mashup of 68 songs!",
            singer: "Daniel Kim",
            path: "./assets/music/Pop Danthology 2013 - Daniel Kim.mp3",
            image: "./assets/img/2013popdance.jpg",
        },
        {
            name: "Pop Danthology 2014",
            singer: "Daniel Kim",
            path: "./assets/music/Pop Danthology 2014 - Daniel Kim.mp3",
            image: "./assets/img/2014popdance.jpg",
        },
        {
            name: "Beauty And A Beat",
            singer: "Justin Bieber ft. Nicki Minaj",
            path: "./assets/music/Beauty And A Beat -  Justin Bieber.mp3",
            image: "./assets/img/baab.jpg",
        },
        {
            name: "Đành Quên",
            singer: "Trúc Duy ft Tony Việt",
            path: "./assets/music/Đành Quên - Trúc Duy ft Tony Việt.mp3",
            image: "./assets/img/danhquen.jpg",
        },
        {
            name: "Bad Day",
            singer: "Daniel Powter",
            path: "./assets/music/Bad Day - Daniel Powter.mp3",
            image: "./assets/img/badday.jpg",
        },
        {
            name: "Free Loop",
            singer: "Daniel Powter",
            path: "./assets/music/Free Loop - Daniel Powter.mp3",
            image: "./assets/img/freeloop.jpg",
        },
        {
            name: "I'm the One",
            singer: "DJ Khaled ft. Justin Bieber, Chance the Rapper, Lil Wayne",
            path: "./assets/music/I'm the One - DJ Khaled ft. Justin Bieber, Chance the Rapper, Lil Wayne.mp3",
            image: "./assets/img/imtheone.jpg",
        },
        {
            name: "We Are Young",
            singer: "Fun ft. Janelle Monáe",
            path: "./assets/music/Fun. - We Are Young ft. Janelle Monáe.mp3",
            image: "./assets/img/weareyoungfun.jpg",
        },
        {
            name: "Somebody That I Used To Know",
            singer: "Gotye (feat. Kimbra)",
            path: "./assets/music/Somebody That I Used To Know - Gotye (feat. Kimbra).mp3",
            image: "./assets/img/sbtiutk.jpg",
        },
        {
            name: "Love Yourself",
            singer: "Justin Bieber",
            path: "./assets/music/Love Yourself - Justin Bieber.mp3",
            image: "./assets/img/loveyourselfjb.jpg",
        },
        {
            name: "Cold Water",
            singer: "Major Lazer (feat. Justin Bieber & MØ)",
            path: "./assets/music/Cold Water - Major Lazer (feat. Justin Bieber & MØ).mp3",
            image: "./assets/img/coldwater.jpg",
        },
        {
            name: "STAY",
            singer: "Justin Bieber",
            path: "./assets/music/STAY - Justin Bieber.mp3",
            image: "./assets/img/stayjb.png",
        },
        {
            name: "Xin lỗi anh yêu em",
            singer: "Minh Vương M4u",
            path: "./assets/music/Xin lỗi anh yêu em - Minh Vương M4u.mp3",
            image: "./assets/img/xlayemv.jpg",
        },
        {
            name: "Va Va Voom",
            singer: "Nicki Minaj",
            path: "./assets/music/Va Va Voom - Nicki Minaj.mp3",
            image: "./assets/img/vavavoom.jpg",
        },
        {
            name: "Anh Đánh Rơi Người Yêu Này",
            singer: "Andiez ft. AMEE",
            path: "./assets/music/Anh Đánh Rơi Người Yêu Này - Andiez ft. AMEE.mp3",
            image: "./assets/img/anhdanhroinynay.jpg",
        },
        {
            name: "DO FOR LOVE",
            singer: "B RAY x AMEE x MASEW",
            path: "./assets/music/DO FOR LOVE - B RAY x AMEE x MASEW.mp3",
            image: "./assets/img/doforlove.jpg",
        },
        {
            name: "Firestone",
            singer: "Kygo ft. Conrad Sewell",
            path: "./assets/music/Firestone - Kygo ft. Conrad Sewell.mp3",
            image: "./assets/img/firestone.jpg",
        },
        {
            name: "FORGET ABOUT HER",
            singer: "TOULIVER X JUSTATEE",
            path: "./assets/music/FORGET ABOUT HER - TOULIVER X JUSTATEE.mp3",
            image: "./assets/img/forgetabouther.jpg",
        },
        {
            name: "Gác Lại Âu Lo",
            singer: "Da LAB ft. Miu Le",
            path: "./assets/music/Gác Lại Âu Lo - Da LAB ft. Miu Le.mp3",
            image: "./assets/img/gaclaiaulo.jpg",
        },
        {
            name: "Heaven On Your Mind",
            singer: "Kygo, Dan Tyminski",
            path: "./assets/music/Heaven On Your Mind - Kygo, Dan Tyminski.mp3",
            image: "./assets/img/heavenonyourmind.jpg",
        },
        {
            name: "nàng thơ.. trời giấu trời mang đi",
            singer: "AMEE & Hoàng Dũng",
            path: "./assets/music/nàng thơ.. trời giấu trời mang đi - AMEE & Hoàng Dũng.mp3",
            image: "./assets/img/nangthotroigiautroimangdi.jpg",
        },
        {
            name: "Phật Đảnh Tôn Thắng Đà Ra Ni (Usnisa Vijaya Dharani)",
            singer: "Tinna Tình x Masew",
            path: "./assets/music/Phật Đảnh Tôn Thắng Đà Ra Ni ( Usnisa Vijaya Dharani) - Tinna Tình x Masew.mp3",
            image: "./assets/img/phatdanhtonthangdarani.jpg",
        },
        {
            name: "Thức Giấc",
            singer: "Da LAB",
            path: "./assets/music/Thức Giấc - Da LAB.mp3",
            image: "./assets/img/thucgiac.jpg",
        },
        {
            name: "Thương Nhiều Hơn Nói",
            singer: "Nhóm Nhạc ... (Đạt G, B Ray, Masew)",
            path: "./assets/music/Thương Nhiều Hơn Nói - Nhóm Nhạc ... (Đạt G, B Ray, Masew).mp3",
            image: "./assets/img/thuongnhieuhononi.jpg",
        },
        {
            name: "Walk Thru Fire",
            singer: "Vicetone ft. Meron Ryan",
            path: "./assets/music/Walk Thru Fire - Vicetone ft. Meron Ryan.mp3",
            image: "./assets/img/walkthroufire.jpg",
        },
        {
            name: "VẠN SỰ NHƯ Ý",
            singer: "Trúc Nhân",
            path: "./assets/music/VẠN SỰ NHƯ Ý - Trúc Nhân.mp3",
            image: "./assets/img/vansunhuytrucnhan.jpg",
        },
        {
            name: "Way Back",
            singer: "Vicetone (feat. Cozi Zuehlsdorff)",
            path: "./assets/music/Way Back - Vicetone (feat. Cozi Zuehlsdorff).mp3",
            image: "./assets/img/wayback.jpg",
        },
        {
            name: "tu thich thich thanh thuong thuong",
            singer: "AMEE & Hoàng Dũng",
            path: "./assets/music/tu thich thich thanh thuong thuong - AMEE & Hoàng Dũng.mp3",
            image: "./assets/img/tuthichthichthanthuonthuong.jpg",
        },
        {
            name: "MẮT BÃO (OST Tiểu Đội 1978)",
            singer: "Tọi x Long Nón Lá x Phương Nghiêm",
            path: "./assets/music/MẮT BÃO (OST Tiểu Đội 1978) - Tọi x Long Nón Lá x Phương Nghiêm.mp3",
            image: "./assets/img/matbao.jpg",
        },
        {
            name: "Cho",
            singer: "Ngọt",
            path: "./assets/music/Cho - Ngọt.mp3",
            image: "./assets/img/chongot.jpg",
        },
        {
            name: "Cho Tôi Đi Theo",
            singer: "Ngọt",
            path: "./assets/music/Cho Tôi Đi Theo - Ngọt.mp3",
            image: "./assets/img/chotoiditheo.jpg",
        },
        {
            name: "CHUYỆN ĐỜI",
            singer: "JGKiD",
            path: "./assets/music/CHUYỆN ĐỜI - JGKiD.mp3",
            image: "./assets/img/chuyendoithom.jpg",
        },
        {
            name: "Cổ Điển (Classic Love)",
            singer: "Tofu x VoVanDuc",
            path: "./assets/music/Cổ Điển (Classic Love) - Tofu x VoVanDuc.mp3",
            image: "./assets/img/codien.jpg",
        },
        {
            name: "Cổ lùn",
            singer: "JGKID ft. Emcee L",
            path: "./assets/music/Cổ lùn - JGKID ft. Emcee L.mp3",
            image: "./assets/img/colun.jpg",
        },
        {
            name: "để quên",
            singer: "Ngọt",
            path: "./assets/music/để quên - Ngọt.mp3",
            image: "./assets/img/dequenngot.jpg",
        },
        {
            name: "Đến Giờ Cơm (XHTDRLX2)",
            singer: "Ái Phương",
            path: "./assets/music/Đến Giờ Cơm (XHTDRLX2) - Ái Phương.mp3",
            image: "./assets/img/dengiocomaiphuong.jpg",
        },
        {
            name: "Đi Qua Hoa Cúc",
            singer: "TeA ft. VoVanDuc",
            path: "./assets/music/Đi Qua Hoa Cúc - TeA ft. VoVanDuc.mp3",
            image: "./assets/img/diquahoacuc.jpg",
        },
        {
            name: "Đốt",
            singer: "Ngọt",
            path: "./assets/music/Đốt - Ngọt.mp3",
            image: "./assets/img/dotngot.jpg",
        },
        {
            name: "Em dao nay",
            singer: "Ngọt",
            path: "./assets/music/Em dao nay - Ngọt.mp3",
            image: "./assets/img/emdaonayngot.jpg",
        },
        {
            name: "Em Không Hiểu",
            singer: "Changg (ft Minh Huy)",
            path: "./assets/music/Em Không Hiểu - Changg (ft Minh Huy).mp3",
            image: "./assets/img/emkhonghieuchangg.jpg",
        },
        {
            name: "Em Trang Trí",
            singer: "Ngọt",
            path: "./assets/music/Em Trang Trí - Ngọt.mp3",
            image: "./assets/img/emtrangtri.jpg",
        },
        {
            name: "GHÉ QUA",
            singer: "Dick x PC x Tofu",
            path: "./assets/music/GHÉ QUA - Dick x PC x Tofu.mp3",
            image: "./assets/img/ghequa.jpg",
        },
        {
            name: "Hát cho đời và hát cho em",
            singer: "Thơm, Đen, Long, Thỏ",
            path: "./assets/music/Hát cho đời và hát cho em - Thơm, Đen, Long, Thỏ.mp3",
            image: "./assets/img/hatchodoihatchoem.jpg",
        },
        {
            name: "Hoàng hôn",
            singer: "Đen ft Worm JB, Sol'bass & LongMin",
            path: "./assets/music/Hoàng hôn - Đen ft Worm JB, Sol'bass & LongMin.mp3",
            image: "./assets/img/hoanghonsolbass.jpg",
        },
        {
            name: "Homie",
            singer: "Rhymastic",
            path: "./assets/music/Homie - Rhymastic.mp3",
            image: "./assets/img/rhymastic.jpg",
        },
        {
            name: "Không Làm Gì",
            singer: "Ngọt",
            path: "./assets/music/Không Làm Gì - Ngọt.mp3",
            image: "./assets/img/khonglamgingot.jpg",
        },
        {
            name: "LẠC",
            singer: "Rhymastic",
            path: "./assets/music/LẠC - Rhymastic.mp3",
            image: "./assets/img/rhymastic.jpg",
        },
        {
            name: "Late Night",
            singer: "Andree (ft. Rhymastic)",
            path: "./assets/music/Late Night - Andree (ft. Rhymastic).mp3",
            image: "./assets/img/latenightandree.jpg",
        },
        {
            name: "Mấy Khi",
            singer: "Ngọt",
            path: "./assets/music/Mấy Khi - Ngọt.mp3",
            image: "./assets/img/maykhingot.jpg",
        },
        {
            name: "Mơ",
            singer: "Đen ft. Hậu Vi (Prod. River Beats)",
            path: "./assets/music/Mơ - Đen ft. Hậu Vi (Prod. River Beats).mp3",
            image: "./assets/img/modenvau.jpg",
        },
        {
            name: "Nhìn",
            singer: "Đa Sắc ft Đen (Mixtape Sắc Đời)",
            path: "./assets/music/Nhìn - Đa Sắc ft Đen (Mixtape Sắc Đời).mp3",
            image: "./assets/img/nhindasac.jpg",
        },
        {
            name: "NỨT (đôi chân đôi tay đôi mắt trái tim)",
            singer: "Ngọt",
            path: "./assets/music/NỨT (đôi chân đôi tay đôi mắt trái tim) - Ngọt.mp3",
            image: "./assets/img/nutngot.jpg",
        },
        {
            name: "Sunshine Alone",
            singer: "Binz (ft. Rhymastic)",
            path: "./assets/music/Sunshine Alone - Binz (ft. Rhymastic).mp3",
            image: "./assets/img/sunshinealone.jpg",
        },
        {
            name: "Ta Và Nàng",
            singer: "JGKiD ft ĐEN",
            path: "./assets/music/Ta Và Nàng - JGKiD ft ĐEN.mp3",
            image: "./assets/img/tavanang.jpg",
        },
        {
            name: "Tan ka ka a k a Ganja",
            singer: "JGKiD , Đen, EmceeL, KraziNoyze, DSK",
            path: "./assets/music/Tan ka ka a k a Ganja - JGKiD , Đen, EmceeL, KraziNoyze, DSK.mp3",
            image: "./assets/img/tankaaaaaa.jpg",
        },
        {
            name: "MỘT NGÀY CỦA BỐ",
            singer: "JokeD x BlackT x LilShadow x DLBlack",
            path: "./assets/music/MỘT NGÀY CỦA BỐ - JokeD x BlackT x LilShadow x DLBlack.mp3",
            image: "./assets/img/motngaycuabo.jpg",
        },
        {
            name: "Một Thuở Thanh Bình",
            singer: "TeA ft. Tuyết & VoVanDuc",
            path: "./assets/music/Một Thuở Thanh Bình - TeA ft. Tuyết & VoVanDuc.mp3",
            image: "./assets/img/mothuothanhbinh.jpg",
        },
        {
            name: "Wind - THE FIRST TAKE",
            singer: "Akeboshi",
            path: "./assets/music/Wind - Akeboshi (THE FIRST TAKE).mp3",
            image: "./assets/img/windtft.jpg",
        },
        {
            name: "Nandemonaiya - なんでもないや",
            singer: "Mone Kamshiraishi",
            path: "./assets/music/Nandemonaiya (なんでもないや) - Mone Kamshiraishi.mp3",
            image: "./assets/img/Kamishiraishi_Mone.jpg",
        },
        {
            name: "スパークル - Your name",
            singer: "Radwimps",
            path: "./assets/music/Your name - スパークル.mp3",
            image: "./assets/img/yournameabc.jpg",
        },
        {
            name: "Theme of Mitsuha",
            singer: "Your Name",
            path: "./assets/music/Theme of Mitsuha.mp3",
            image: "./assets/img/Mitsuha.jpg",
        },
        {
            name: "Nandemonaiya - Kamishiraishi Mone (Maxone Remix)",
            singer: "Kamishiraishi Mone",
            path: "./assets/music/Nandemonaiya - Kamishiraishi Mone (Maxone Remix).mp3",
            image: "./assets/img/nandemoremix.jpg",
        },
        {
            name: "Grand Escape - A Weathering With You",
            singer: "Toko Miura",
            path: "./assets/music/Grand Escape (A Weathering With You) - RADWIMPS.mp3",
            image: "./assets/img/grandesscape.jpg",
        },
        {
            name: "Is There Still Anything That Love Can Do",
            singer: "Radwimps",
            path: "./assets/music/Is There Still Anything That Love Can Do - RADWIMPS.mp3",
            image: "./assets/img/itsattlcd.jpg",
        },
        {
            name: "すずめ",
            singer: "RADWIMPS feat.十明 (Toaka)",
            path: "./assets/music/すずめ - RADWIMPS feat.十明.mp3",
            image: "./assets/img/すずめ.jpg",
        },
        {
            name: "Rain",
            singer: "Hata Motohiro",
            path: "./assets/music/Rain - Hata Motohiro.mp3",
            image: "./assets/img/rainhata.jpg",
        },
        {
            name: "Sakura Anata ni Deaete Yokatta",
            singer: "5 centimet per second",
            path: "./assets/music/Sakura Anata ni Deaete Yokatta - 5 centimet per second.mp3",
            image: "./assets/img/5cms.jpg",
        },
        {
            name: "One More Time,One More Chance",
            singer: "Masayoshi Zamayaki",
            path: "./assets/music/One More Time,One More Chance - Masayoshi Zamayaki.mp3",
            image: "./assets/img/5cmsss.jpg",
        },
        {
            name: "Kiki's Delivery Service",
            singer: " Umi No Mieru Machi Piano",
            path: "./assets/music/Kiki's Delivery Service - Umi No Mieru Machi Piano.mp3",
            image: "./assets/img/kikidelivery.jpg",
        },
        {
            name: "Merry-Go-Round of Life",
            singer: "Howl's Moving Castle",
            path: "./assets/music/Merry-Go-Round of Life (from 'Howl's Moving Castle').mp3",
            image: "./assets/img/howlmovingcastle.jpg",
        },
        {
            name: "The Name Of Life",
            singer: "Spirited Away (Piano)",
            path: "./assets/music/The Name Of Life - Spirited Away (Piano).mp3",
            image: "./assets/img/thenameoflife.jpg",
        },
        {
            name: "Summer of Farewells",
            singer: "From Up On Poppy Hill",
            path: "./assets/music/Summer of Farewells - From Up On Poppy Hill.mp3",
            image: "./assets/img/fromuponpoppyhill.jpg",
        },
        {
            name: "River Flows in You",
            singer: "Yiruma, (이루마)",
            path: "./assets/music/River Flows in You - Yiruma, (이루마).mp3",
            image: "./assets/img/riverflowsinyou.jpg",
        },
        {
            name: "Inochi no Namae",
            singer: "Spirited Away",
            path: "./assets/music/Inochi no Namae - Spirited Away.mp3",
            image: "./assets/img/SpiritedAway.jpg",
        },
        {
            name: "Take Me Hands",
            singer: "",
            path: "./assets/music/Take me hands.mp3",
            image: "./assets/img/takemehand.jpg",
        },
        {
            name: "好きだから",
            singer: "ユイカ",
            path: "./assets/music/好きだから- ユイカ.mp3",
            image: "./assets/img/ab67616d0000b273d36c9f45b61735554adbaa03.jpg",
        },
        {
            name: "今はいいんだよ",
            singer: "Kotoha",
            path: "./assets/music/今はいいんだよ - MIMICovered by Kotoha.mp3",
            image: "./assets/img/ab67616d0000b273179500e5a464990c58696c56.jpg",
        },
        {
            name: "ロクデナシ愛が灯る",
            singer: "Rokudenashi",
            path: "./assets/music/ロクデナシ愛が灯る - Rokudenashi.mp3",
            image: "./assets/img/ロクデナシ愛が灯る.jpg",
        },
        {
            name: "As you don't know",
            singer: "Rokudenashi",
            path: "./assets/music/As you don't know - Rokudenashi.mp3",
            image: "./assets/img/asyouknow.jpg",
        },
        {
            name: "Gaze",
            singer: "Rokudenashi",
            path: "./assets/music/Gaze - Rokudenashi.mp3",
            image: "./assets/img/Gaze.jpg",
        },
        {
            name: "One Voice",
            singer: "Rokudenashi",
            path: "./assets/music/One Voice - Rokudenashi.mp3",
            image: "./assets/img/onevoice.jpg",
        },
        {
            name: "Ambiguous",
            singer: "Rokudenashi",
            path: "./assets/music/Ambiguous - Rokudenashi.mp3",
            image: "./assets/img/Ambiguous.jpg",
        },
        {
            name: "Spica",
            singer: "Rokudenashi",
            path: "./assets/music/Spica - Rokudenashi.mp3",
            image: "./assets/img/spica.jpg",
        },
        {
            name: "ロクテナシ言葉の続き - Words to Follow",
            singer: "Rokudenashi",
            path: "./assets/music/ロクテナシ言葉の続き Words to Follow - Rokudenashi.mp3",
            image: "./assets/img/wordstofollow.png",
        },
        {
            name: "打上花火 - Uchiagehanabi",
            singer: "DAOKO ft 米津玄師",
            path: "./assets/music/米津玄師『打上花火』 - DAOKO.mp3",
            image: "./assets/img/daoko.jpg",
        },
        {
            name: "Lemon",
            singer: "Kenshi Yonezu",
            path: "./assets/music/Lemon - Kenshi Yonezu 米津玄師.mp3",
            image: "./assets/img/lemon.jpg",
        },
        {
            name: "Shinunoga E-Wa",
            singer: "Fujii Kaze",
            path: "./assets/music/Shinunoga E Wa - Fujii Kaze.mp3",
            image: "./assets/img/Shinunoga E-Wa.jpg",
        },
        {
            name: "Michi Teyu Ku (Overflowing)",
            singer: "Fujii Kaze",
            path: "./assets/music/Michi Teyu Ku (Overflowing) - Fujii Kaze.mp3",
            image: "./assets/img/michiteyuku.jpg",
        },
        {
            name: "Hien",
            singer: "Kenshi Yonezu",
            path: "./assets/music/Hien.mp3",
            image: "./assets/img/hien.jpg",
        },
        {
            name: "Dan Dan Kokoro",
            singer: "Hikareteku",
            path: "./assets/music/Dan Dan Kokoro - Hikareteku.mp3",
            image: "./assets/img/DanDanKokoro.jpg",
        },
        {
            name: "群青",
            singer: "YOASOBI",
            path: "./assets/music/群青 (THE FIRST TAKE) - YOASOBI.mp3",
            image: "./assets/img/群青.jpg",
        },
        {
            name: "高嶺のなでしこ - THE FIRST TAKE",
            singer: "HoneyWorks - 可愛くてごめん feat. CHiCO, mona, ハコニワリリィ, 可憐なアイボリー",
            path: "./assets/music/HoneyWorks (THE FIRST TAKE) - 可愛くてごめん feat. CHiCO, mona, ハコニワリリィ, 可憐なアイボリー, 高嶺のなでしこ.mp3",
            image: "./assets/img/kawaiigomei.jpg",
        },
        {
            name: "SAWARUNA",
            singer: "coco. & Hanemii",
            path: "./assets/music/coco. & Hanemii - SAWARUNA.mp3",
            image: "./assets/img/sawaruna.jpg",
        },
        {
            name: "我愛你",
            singer: "CodyLee(李)",
            path: "./assets/music/CodyLee(李) - 我愛你.mp3",
            image: "./assets/img/codylee.jpg",
        },
        {
            name: "Tám Chữ Có",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Tám Chữ Có - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Chênh Vênh",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Chênh Vênh - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Trời Ơi",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Trời Ơi - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Giấc Mộng Lớn",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Giấc Mộng Lớn - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Thương",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Thương - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Nhiều Người Ôm Giấc Mơ",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Nhiều Người Ôm Giấc Mơ - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Đôi Bờ",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Đôi Bờ - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Gói Con Tim Làm Quà (Bò Sữa Bay OST)",
            singer: "Mounter x Nguyễn Hùng",
            path: "./assets/music/Gói Con Tim Làm Quà (Bò Sữa Bay OST) - Mounter x Nguyễn Hùng.mp3",
            image: "./assets/img/goicontimlamqua.jpg",
        },
        {
            name: "Lỡ Thương Nhau (Bò Sữa Bay Original Soundtrack)",
            singer: "Nguyễn Hùng",
            path: "./assets/music/Lỡ Thương Nhau (Bò Sữa Bay Original Soundtrack).mp3",
            image: "./assets/img/5648bcd8344046ec6c0db6955a0e23b0.jpg",
        },
        {
            name: "Như Một Người Rưng",
            singer: "Chủ Tịch Mai x Giám Đốc Hà",
            path: "./assets/music/Như Một Người Rưng - Chủ Tịch Mai x Giám Đốc Hà.mp3",
            image: "./assets/img/nhu1ngrung.jpg",
        },
        {
            name: "ĐƯA CON ĐI LÀM",
            singer: "ANH BẰNG ft. CƯƠNG QUÀNG",
            path: "./assets/music/ANH BẰNG - ĐUA CON ĐI LAM - [feat. CUONG QUANG].mp3",
            image: "./assets/img/duacondilam.jpg",
        },
        {
            name: "VIÊN ĐÁ NHỎ",
            singer: "NAM CA SĨ GIẤU MẶT",
            path: "./assets/music/VIÊN ĐÁ NHỎ - NAM CA SĨ GIẤU MẶT COVER.mp3",
            image: "./assets/img/viendanho.jpg",
        },
        {
            name: "Tệ Thật, Anh Nhớ Em (Live)",
            singer: "Orange",
            path: "./assets/music/Tệ Thật, Anh Nhớ Em (Live) - Orange.mp3",
            image: "./assets/img/tethatanhnhoem.jpg",
        },
        {
            name: "Mưa rơi xuống cả thế gian",
            singer: "Châu thẩm ft. Trần Gia Hoa",
            path: "./assets/music/Mưa rơi xuống cả thế gian - Châu thẩm ft. Trần Gia Hoa.mp3",
            image: "./assets/img/truytimluulydang.jpg",
        },
        {
            name: "EM TÔI",
            singer: "Liên Minh Kỳ Tích",
            path: "./assets/music/EM TÔI.mp3",
            image: "./assets/img/emtoi.jpg",
        },
        {
            name: "Những em bé Mặt Trời",
            singer: "Đen x Lynk Lee x Pink Frog",
            path: "./assets/music/Đen x Lynk Lee x Pink Frog - Những em bé Mặt Trời.mp3",
            image: "./assets/img/nhungembemattroi.jpg",
        },
        {
            name: "Ngã 3 Nghi Lộc",
            singer: "1234567dnight ft Tizag",
            path: "./assets/music/Nga 3 Nghi Loc ft Tizag - 1234567dnight.mp3",
            image: "./assets/img/mqdefault15641981651.jpg",
        },
        {
            name: "THẾ GIỚI CỦA ANH",
            singer: "TINH HÀ SAY HI",
            path: "./assets/music/THẾ GIỚI CỦA ANH - TINH HÀ SAY HI.mp3",
            image: "./assets/img/thegioicuaanh.jpg",
        },
        {
            name: "LAVIEM",
            singer: "TINH HÀ SAY HI",
            path: "./assets/music/LAVIEM - TINH HÀ SAY HI - OFFICIAL VISUALIZER.mp3",
            image: "./assets/img/artworks-fMaXYJ4hBgZRDrse-FbZyOA-t1080x1080.jpg",
        },
        {
            name: "50 Cuộc Gọi Nhỡ",
            singer: "Tinh Hà Say Hi",
            path: "./assets/music/50 CUỘC GỌI NHỠ - TINH HÀ SAY HI.mp3",
            image: "./assets/img/50cuocgoinho.jpg",
        },
        {
            name: "chờ chút...",
            singer: "CONGB",
            path: "./assets/music/chờ chút... CONGB - TINH HÀ SAY HI.mp3",
            image: "./assets/img/chochut.jpg",
        },
        {
            name: "EM ƠI VỀ THÔI",
            singer: "LION VUI TƯƠI",
            path: "./assets/music/EM ƠI VỀ THÔI - LION VUI TƯƠI.mp3",
            image: "./assets/img/emoivethoilionvuituoi.jpg",
        },
        {
            name: "Gặp Lại Năm Ta 60",
            singer: "Orange",
            path: "./assets/music/Orange - ' Gặp Lại Năm Ta 60 '.mp3",
            image: "./assets/img/87aa9ec6639790bf025ee060b23d01d3.jpg",
        },
        {
            name: "MỐI DUYÊN VÀNG",
            singer: "TUẤN CRY (feat. VÕ THU HÀ) [Prod. DRUM7]",
            path: "./assets/music/TUẤN CRY - MỐI DUYÊN VÀNG (feat. VÕ THU HÀ) [Prod. DRUM7] Visualizer.mp3",
            image: "./assets/img/moiduyenvang.jpg",
        },
        {
            name: "Con Người (Cô Độc Nhất Thiên Hà)",
            singer: "Mer",
            path: "./assets/music/con người (cô độc nhất thiên hà).mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Đêm Định Mệnh",
            singer: "Mer",
            path: "./assets/music/đêm định mệnh.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Khán Đài Không Anh",
            singer: "Mer ft. Bích Phương",
            path: "./assets/music/khán đài không anh.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Ngưu Lang Chức Nữ",
            singer: "Mer",
            path: "./assets/music/Ngưu Lang Chức Nữ.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Tinh Cầu Vô Cảm",
            singer: "Mer",
            path: "./assets/music/tinh cầu vô cảm.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Bé Con, Sao Hôm Và Sao Mai",
            singer: "Mer",
            path: "./assets/music/bé con, sao Hôm và sao Mai.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Tần Số Tình Yêu",
            singer: "Mer",
            path: "./assets/music/tần số tình yêu.mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        {
            name: "Phật (the Buddha of my life)",
            singer: "Mer ft. Khoai Lang Thang",
            path: "./assets/music/Phật (the Buddha of my life).mp3",
            image: "./assets/img/nhanngamer.jpg",
        },
        // {
        //     name: "",
        //     singer: "",
        //     path: "./assets/music/.mp3",
        //     image: "./assets/img/.jpg",
        // },
        // {
        //     name: "",
        //     singer: "",
        //     path: "./assets/music/.mp3",
        //     image: "./assets/img/.jpg",
        // },
        // {
        //     name: "",
        //     singer: "",
        //     path: "./assets/music/.mp3",
        //     image: "./assets/img/.jpg",
        // },
    ],

     render() {
        const htmls = this.songs.map((song, index) => {
            return `
            <li class="playlist__item" data-index="${index}">
                <div class="playlist__item-img">
                    <img src="${song.image}" alt="">
                </div>
                <div class="playlist__item-info">
                    <h3 class="playlist__item-name">
                        ${song.name}
                    </h3>
                    <p class="playlist__item-singer">
                        ${song.singer}
                    </p>
                </div>
                <div class="music-waves">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
        </li>
            `;
        });

        playlistList.innerHTML = htmls.join("");
        this.renderAlbums();
    },

    normalizeSearchText(value) {
        return value
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase()
            .replace(/đ/g, "d");
    },

    filterSongs(query) {
        const normalizedQuery = this.normalizeSearchText(query.trim());
        let visibleCount = 0;

        $$(".playlist__item").forEach((item) => {
            const song = this.songs[Number(item.dataset.index)];
            const searchableText = song
                ? this.normalizeSearchText(`${song.name} ${song.singer}`)
                : "";
            const matches = searchableText.includes(normalizedQuery);

            item.classList.toggle("hidden", !matches);
            if (matches) visibleCount++;
        });

        let emptyState = playlistList.querySelector(".no-result");
        if (visibleCount === 0) {
            if (!emptyState) {
                emptyState = document.createElement("li");
                emptyState.className = "no-result";
                emptyState.setAttribute("role", "status");
                playlistList.append(emptyState);
            }
            emptyState.textContent = query.trim()
                ? "Không tìm thấy bài hát phù hợp."
                : "Chưa có bài hát trong thư viện.";
        } else if (emptyState) {
            emptyState.remove();
        }

        playlistList.dispatchEvent(new Event("scroll"));
    },

    loadAlbums() {
        try {
            const savedAlbums = window.localStorage.getItem(ALBUM_STORAGE_KEY);
            if (savedAlbums === null) return;

            const parsedAlbums = JSON.parse(savedAlbums);
            if (!Array.isArray(parsedAlbums)) {
                throw new Error("Album data must be an array.");
            }

            const songPaths = new Set(this.songs.map((song) => song.path));
            let skippedItems = 0;
            this.albums = parsedAlbums.reduce((albums, album) => {
                if (
                    !album ||
                    typeof album.id !== "string" ||
                    typeof album.title !== "string" ||
                    !Array.isArray(album.songPaths)
                ) {
                    skippedItems++;
                    return albums;
                }

                const validSongPaths = album.songPaths.filter(
                    (path) => typeof path === "string" && songPaths.has(path)
                );
                if (validSongPaths.length !== album.songPaths.length) {
                    skippedItems++;
                }

                albums.push({
                    id: album.id,
                    title: album.title,
                    songPaths: [...new Set(validSongPaths)],
                    coverImage:
                        typeof album.coverImage === "string"
                            ? album.coverImage
                            : "",
                });
                return albums;
            }, []);

            if (skippedItems > 0) {
                this.albumStorageMessage =
                    "Một số dữ liệu album không hợp lệ hoặc bài hát không còn tồn tại.";
            }
        } catch (error) {
            this.albumStorageBlocked = true;
            this.albumStorageMessage =
                "Không thể đọc dữ liệu album đã lưu. Dữ liệu cũ được giữ nguyên.";
            console.error("Could not load saved albums.", error);
        }
    },

    persistAlbums(albums) {
        if (this.albumStorageBlocked) {
            this.albumStorageMessage =
                "Không thể lưu vì dữ liệu album hiện có không đọc được; dữ liệu cũ được giữ nguyên.";
            this.renderAlbumStatus();
            return false;
        }

        try {
            window.localStorage.setItem(ALBUM_STORAGE_KEY, JSON.stringify(albums));
            this.albums = albums;
            this.albumStorageMessage = "";
            return true;
        } catch (error) {
            this.albumStorageMessage =
                "Không thể lưu album. Hãy kiểm tra dung lượng hoặc quyền lưu trữ của trình duyệt.";
            console.error("Could not save albums.", error);
            this.renderAlbumStatus();
            return false;
        }
    },

    renderAlbumStatus() {
        const status = $(".album-status");
        if (status) status.textContent = this.albumStorageMessage;
    },

    createAlbumId() {
        return `album-${Date.now().toString(36)}-${Math.random()
            .toString(36)
            .slice(2, 10)}`;
    },

    renderAlbums() {
        const albumList = $(".playlist__album-list");
        if (!albumList) return;

        albumList.textContent = "";
        this.renderAlbumStatus();

        if (this.viewAlbumId) {
            const album = this.albums.find(
                (item) => item.id === this.viewAlbumId
            );
            if (!album) {
                this.viewAlbumId = null;
            } else {
                const header = document.createElement("div");
                header.className = "album-detail__header";

                const backButton = document.createElement("button");
                backButton.className = "album-action";
                backButton.type = "button";
                backButton.dataset.albumAction = "back";
                backButton.textContent = "← Album";

                const title = document.createElement("h4");
                title.className = "album-detail__title";
                title.textContent = album.title;

                const editButton = document.createElement("button");
                editButton.className = "album-action";
                editButton.type = "button";
                editButton.dataset.albumAction = "edit";
                editButton.dataset.albumId = album.id;
                editButton.textContent = "Sửa";

                const playAlbumButton = document.createElement("button");
                playAlbumButton.className = "album-action";
                playAlbumButton.type = "button";
                playAlbumButton.dataset.albumAction = "play-album";
                playAlbumButton.dataset.albumId = album.id;
                playAlbumButton.textContent = "Phát album";

                header.append(backButton, title, playAlbumButton, editButton);
                albumList.append(header);

                const memberPaths = new Set(album.songPaths);
                const songs = this.songs.filter((song) =>
                    memberPaths.has(song.path)
                );

                if (songs.length === 0) {
                    const emptyMessage = document.createElement("p");
                    emptyMessage.className = "album-empty";
                    emptyMessage.textContent = "Album chưa có bài hát.";
                    albumList.append(emptyMessage);
                }

                songs.forEach((song) => {
                    const row = document.createElement("div");
                    row.className = "album-song";
                    row.dataset.songPath = song.path;

                    const image = document.createElement("img");
                    image.src = song.image;
                    image.alt = "";

                    const info = document.createElement("div");
                    info.className = "album-song__info";
                    const songTitle = document.createElement("strong");
                    songTitle.textContent = song.name;
                    const singer = document.createElement("span");
                    singer.textContent = song.singer;
                    info.append(songTitle, singer);

                    const playButton = document.createElement("button");
                    playButton.className = "album-action album-song__play";
                    playButton.type = "button";
                    playButton.dataset.albumAction = "play-song";
                    playButton.dataset.albumId = album.id;
                    playButton.dataset.songPath = song.path;
                    playButton.setAttribute("aria-label", `Phát ${song.name}`);
                    playButton.textContent = "Phát";

                    const removeButton = document.createElement("button");
                    removeButton.className = "album-action";
                    removeButton.type = "button";
                    removeButton.dataset.albumAction = "remove-song";
                    removeButton.dataset.albumId = album.id;
                    removeButton.dataset.songPath = song.path;
                    removeButton.textContent = "Bỏ";

                    row.append(image, info, playButton, removeButton);
                    albumList.append(row);
                });
                if (this.playbackAlbumId === album.id) this.activeSong();
                return;
            }
        }

        if (this.albums.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "album-empty";
            emptyMessage.textContent = "Chưa có album. Hãy tạo album đầu tiên.";
            albumList.append(emptyMessage);
            return;
        }

        this.albums.forEach((album) => {
            const card = document.createElement("article");
            card.className = "album-card";

            const openButton = document.createElement("button");
            openButton.className = "album-card__open";
            openButton.type = "button";
            openButton.dataset.albumAction = "open";
            openButton.dataset.albumId = album.id;

            const coverSong = this.songs.find(
                (song) => song.path === album.songPaths[0]
            );
            if (album.coverImage || coverSong) {
                const image = document.createElement("img");
                image.src = album.coverImage || coverSong.image;
                image.alt = "";
                openButton.append(image);
            }

            const info = document.createElement("span");
            info.className = "album-card__info";
            const title = document.createElement("strong");
            title.textContent = album.title;
            const count = document.createElement("span");
            count.textContent = `${album.songPaths.length} bài hát`;
            info.append(title, count);
            openButton.append(info);

            const actions = document.createElement("div");
            actions.className = "album-card__actions";
            ["edit", "delete"].forEach((action) => {
                const button = document.createElement("button");
                button.className = "album-action";
                button.type = "button";
                button.dataset.albumAction = action;
                button.dataset.albumId = album.id;
                button.textContent = action === "edit" ? "Sửa" : "Xóa";
                actions.append(button);
            });

            card.append(openButton, actions);
            albumList.append(card);
        });
    },

    getPlaybackQueue() {
        if (!this.playbackAlbumId) return this.songs;

        const album = this.albums.find(
            (item) => item.id === this.playbackAlbumId
        );
        if (!album) return this.songs;

        const songsByPath = new Map(
            this.songs.map((song) => [song.path, song])
        );
        return album.songPaths
            .map((path) => songsByPath.get(path))
            .filter(Boolean);
    },

    getPlaybackAlbum() {
        return (
            this.albums.find((item) => item.id === this.playbackAlbumId) || null
        );
    },

    notifyPlaybackContextChange() {
        window.dispatchEvent(new Event("playbackcontextchange"));
    },

    playAlbum(album, songPath = null) {
        const queue = album.songPaths
            .map((path) => this.songs.find((song) => song.path === path))
            .filter(Boolean);
        if (queue.length === 0) {
            this.albumStorageMessage = "Album này chưa có bài hát khả dụng.";
            this.renderAlbumStatus();
            return;
        }

        const songIndex = songPath
            ? queue.findIndex((song) => song.path === songPath)
            : 0;
        if (songIndex < 0) {
            this.albumStorageMessage = "Bài hát không còn trong album này.";
            this.renderAlbumStatus();
            return;
        }

        this.playbackAlbumId = album.id;
        this.currentIndex = songIndex;
        songPlayedList.clear();
        if (this.isRandom) songPlayedList.add(songIndex);
        this.loadCurrentSong();
        this.activeSong();
        this.notifyPlaybackContextChange();
        audio.play();
    },

    syncPlaybackQueue(currentSongPath, wasPlaying) {
        const queue = this.getPlaybackQueue();
        songPlayedList.clear();

        if (queue.length === 0) {
            this.switchToLibraryQueue(currentSongPath, wasPlaying);
            return;
        }

        const currentIndex = queue.findIndex(
            (song) => song.path === currentSongPath
        );
        if (currentIndex >= 0) {
            this.currentIndex = currentIndex;
        } else {
            this.currentIndex = Math.max(
                0,
                Math.min(this.currentIndex, queue.length - 1)
            );
            this.loadCurrentSong();
            if (wasPlaying) audio.play();
        }

        if (this.isRandom) songPlayedList.add(this.currentIndex);
        this.activeSong();
        this.notifyPlaybackContextChange();
    },

    switchToLibraryQueue(currentSongPath, wasPlaying) {
        this.playbackAlbumId = null;
        songPlayedList.clear();
        const songIndex = this.songs.findIndex(
            (song) => song.path === currentSongPath
        );
        this.currentIndex = songIndex >= 0 ? songIndex : 0;
        this.loadCurrentSong();
        if (wasPlaying) audio.play();
        this.activeSong();
        this.notifyPlaybackContextChange();
    },

    openAlbumEditor(album = null) {
        const dialog = $("#albumDialog");
        const form = dialog.querySelector(".album-form");
        const picker = dialog.querySelector(".album-picker__list");
        const search = $("#albumSongSearch");
        const titleInput = $("#albumName");
        const formError = dialog.querySelector(".album-form__error");
        const selectedPaths = new Set(album ? album.songPaths : []);

        form.reset();
        formError.textContent = "";
        picker.textContent = "";
        dialog.dataset.albumId = album ? album.id : "";
        dialog.querySelector(".album-dialog__title").textContent = album
            ? "Sửa album"
            : "Tạo album";
        dialog.querySelector(".album-form__save").textContent = album
            ? "Lưu thay đổi"
            : "Lưu album";
        titleInput.value = album ? album.title : "";
        search.value = "";

        this.songs.forEach((song) => {
            const label = document.createElement("label");
            label.className = "album-picker__item";
            label.dataset.search =
                `${song.name} ${song.singer}`.toLocaleLowerCase();

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.value = song.path;
            checkbox.checked = selectedPaths.has(song.path);

            const name = document.createElement("span");
            name.textContent = `${song.name} — ${song.singer}`;
            label.append(checkbox, name);
            picker.append(label);
        });

        this.updateAlbumPicker();
        dialog.showModal();
        titleInput.focus();
    },

    updateAlbumPicker() {
        const dialog = $("#albumDialog");
        const search = $("#albumSongSearch").value.trim().toLocaleLowerCase();
        const rows = dialog.querySelectorAll(".album-picker__item");
        const checkedCount = dialog.querySelectorAll(
            ".album-picker__item input:checked"
        ).length;

        rows.forEach((row) => {
            row.hidden = !row.dataset.search.includes(search);
        });
        dialog.querySelector(".album-picker__count").textContent =
            `${checkedCount} bài đã chọn`;
    },

    handleAlbumEvents() {
        const dialog = $("#albumDialog");

        $$(".playlist__tab").forEach((tab) => {
            tab.addEventListener("click", () => {
                const showAlbums = tab.dataset.view === "albums";
                $$(".playlist__tab").forEach((item) => {
                    item.classList.toggle("active", item === tab);
                });
                playlistList.hidden = showAlbums;
                $(".playlist__albums").hidden = !showAlbums;
                $(".playlist__search-bar").hidden = showAlbums;
                $(".scroll-to-bottom").hidden = showAlbums;
                if (showAlbums) this.renderAlbums();
            });
        });

        $("#playlistSearch").addEventListener("input", (event) => {
            this.filterSongs(event.currentTarget.value);
        });

        $(".playlist__create-album").addEventListener("click", () => {
            this.openAlbumEditor();
        });

        $(".playlist__album-list").addEventListener("click", (event) => {
            const button = event.target.closest("[data-album-action]");
            if (!button) return;

            const { albumAction, albumId, songPath } = button.dataset;
            const album = this.albums.find((item) => item.id === albumId);
            if (albumAction === "open" && album) {
                this.viewAlbumId = album.id;
                this.renderAlbums();
            } else if (albumAction === "play-album" && album) {
                this.playAlbum(album);
            } else if (albumAction === "play-song" && album) {
                this.playAlbum(album, songPath);
            } else if (albumAction === "edit" && album) {
                this.openAlbumEditor(album);
            } else if (albumAction === "back") {
                this.viewAlbumId = null;
                this.renderAlbums();
            } else if (albumAction === "remove-song" && album) {
                const isActivePlayback = this.playbackAlbumId === album.id;
                const currentSongPath = isActivePlayback
                    ? this.currentSong.path
                    : null;
                const wasPlaying = isActivePlayback && !audio.paused;
                const updatedAlbum = {
                    ...album,
                    songPaths: album.songPaths.filter(
                        (path) => path !== songPath
                    ),
                };
                const nextAlbums = this.albums.map((item) =>
                    item.id === album.id ? updatedAlbum : item
                );
                if (this.persistAlbums(nextAlbums)) {
                    if (isActivePlayback) {
                        this.syncPlaybackQueue(currentSongPath, wasPlaying);
                    }
                    this.renderAlbums();
                }
            } else if (albumAction === "delete" && album) {
                if (!window.confirm(`Xóa album "${album.title}"?`)) return;
                const isActivePlayback = this.playbackAlbumId === album.id;
                const currentSongPath = isActivePlayback
                    ? this.currentSong.path
                    : null;
                const wasPlaying = isActivePlayback && !audio.paused;
                const nextAlbums = this.albums.filter(
                    (item) => item.id !== album.id
                );
                if (this.persistAlbums(nextAlbums)) {
                    if (isActivePlayback) {
                        this.switchToLibraryQueue(
                            currentSongPath,
                            wasPlaying
                        );
                    }
                    if (this.viewAlbumId === album.id) this.viewAlbumId = null;
                    this.renderAlbums();
                }
            }
        });

        $("#albumSongSearch").addEventListener("input", () => {
            this.updateAlbumPicker();
        });
        $("#albumSongSearch").addEventListener("keydown", (event) => {
            if (event.key === "Enter") event.preventDefault();
        });
        dialog
            .querySelector(".album-picker__list")
            .addEventListener("change", () => this.updateAlbumPicker());

        dialog
            .querySelector(".album-dialog__close")
            .addEventListener("click", () => dialog.close());
        dialog
            .querySelector(".album-form__cancel")
            .addEventListener("click", () => dialog.close());

        dialog
            .querySelector(".album-form")
            .addEventListener("submit", (event) => {
                event.preventDefault();
                const title = $("#albumName").value.trim();
                const formError = dialog.querySelector(".album-form__error");
                const albumId = dialog.dataset.albumId;
                const selectedSongPaths = [
                    ...dialog.querySelectorAll(
                        ".album-picker__item input:checked"
                    ),
                ].map((checkbox) => checkbox.value);

                if (!title) {
                    formError.textContent = "Hãy nhập tên album.";
                    return;
                }
                if (selectedSongPaths.length === 0) {
                    formError.textContent =
                        "Hãy chọn ít nhất một bài hát cho album.";
                    return;
                }
                if (
                    this.albums.some(
                        (album) =>
                            album.id !== albumId &&
                            album.title.toLocaleLowerCase() ===
                                title.toLocaleLowerCase()
                    )
                ) {
                    formError.textContent = "Tên album này đã được sử dụng.";
                    return;
                }

                const firstSong = this.songs.find(
                    (song) => song.path === selectedSongPaths[0]
                );
                const updatedAlbum = {
                    id: albumId || this.createAlbumId(),
                    title,
                    songPaths: [...new Set(selectedSongPaths)],
                    coverImage: firstSong ? firstSong.image : "",
                };
                const nextAlbums = albumId
                    ? this.albums.map((album) =>
                          album.id === albumId ? updatedAlbum : album
                      )
                    : [...this.albums, updatedAlbum];
                const isActivePlayback =
                    this.playbackAlbumId === updatedAlbum.id;
                const currentSongPath = isActivePlayback
                    ? this.currentSong.path
                    : null;
                const wasPlaying = isActivePlayback && !audio.paused;

                if (!this.persistAlbums(nextAlbums)) {
                    formError.textContent = this.albumStorageMessage;
                    return;
                }
                if (isActivePlayback) {
                    this.syncPlaybackQueue(currentSongPath, wasPlaying);
                }
                this.viewAlbumId = updatedAlbum.id;
                this.renderAlbums();
                dialog.close();
            });
    },

    activeSong() {
        const songs = $$(".playlist__item");
        const musicWaves = $$(".music-waves");
        const currentSong = this.currentSong;
        songs.forEach((song, index) => {
            const isActive =
                !this.playbackAlbumId && index === this.currentIndex;
            song.classList.toggle("active", isActive);
            if (musicWaves[index]) {
                musicWaves[index].classList.toggle("active", isActive);
            }
            if (isActive && !song.classList.contains("hidden")) {
                song.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                    inline: "center",
                });
            }
        });

        $$(".album-song").forEach((song) => {
            const isActive =
                this.playbackAlbumId === this.viewAlbumId &&
                this.playbackAlbumId !== null &&
                currentSong &&
                song.dataset.songPath === currentSong.path;
            song.classList.toggle("active", Boolean(isActive));
        });
    },

    defineProperties() {
        Object.defineProperty(this, "currentSong", {
            get: () => this.getPlaybackQueue()[this.currentIndex],
        });
    },

    timeFormat(seconds) {
        const date = new Date(null);
        date.setSeconds(seconds);
        return date.toISOString().slice(14, 19);
    },

    loadCurrentSong() {
        const _this = this;
        const song = this.currentSong;
        if (!song) {
            throw new Error("Cannot load a song from an empty playback queue.");
        }

        songName.textContent = song.name;
        singerName.textContent = song.singer;
        cdImg.src = song.image;
        audio.src = song.path;
        audio.volume = this.currentVolume;

        audio.onloadedmetadata = function () {
            songCurrentTime.textContent = _this.timeFormat(
                this.currentTime.toFixed(2)
            );
            songDuration.textContent = _this.timeFormat(
                this.duration.toFixed(2)
            );
        };
    },

    nextSong() {
        const queue = this.getPlaybackQueue();
        if (queue.length === 0) {
            throw new Error("Cannot advance an empty playback queue.");
        }

        this.currentIndex++;
        if (this.currentIndex >= queue.length) {
            this.currentIndex = 0;
        }
        this.loadCurrentSong();
        this.activeSong();
    },

    prevSong() {
        const queue = this.getPlaybackQueue();
        if (queue.length === 0) {
            throw new Error("Cannot go back in an empty playback queue.");
        }

        this.currentIndex--;
        if (this.currentIndex < 0) {
            this.currentIndex = queue.length - 1;
        }
        this.loadCurrentSong();
        this.activeSong();
    },

    randomSong() {
        const queue = this.getPlaybackQueue();
        if (queue.length === 0) {
            throw new Error("Cannot shuffle an empty playback queue.");
        }
        if (queue.length === 1) {
            this.currentIndex = 0;
            this.activeSong();
            return;
        }

        let availableIndexes = queue
            .map((_, index) => index)
            .filter(
                (index) =>
                    index !== this.currentIndex && !songPlayedList.has(index)
            );
        if (availableIndexes.length === 0) {
            songPlayedList.clear();
            availableIndexes = queue
                .map((_, index) => index)
                .filter((index) => index !== this.currentIndex);
        }

        const newIndex =
            availableIndexes[
                Math.floor(Math.random() * availableIndexes.length)
            ];
        this.currentIndex = newIndex;
        this.loadCurrentSong();
        songPlayedList.add(newIndex);
        this.activeSong();
    },

    handleEvents() {
        const _this = this;

        // Xử lý quay cd
        const cdAnimate = cdImg.animate([{ transform: "rotate(360deg)" }], {
            duration: 10000,
            iterations: Infinity,
        });

        cdAnimate.pause();

        // Play + Pause
        btnPlay.onclick = function () {
            if (_this.isPlaying) {
                audio.pause();
            } else {
                audio.play();
            }
            _this.activeSong();
        };

        // Lắng nghe khi nhạc được chạy
        audio.onplay = function () {
            _this.isPlaying = true;
            btnPlay.classList.add("playing");
            cdAnimate.play();
        };

        // Lắng nghe khi nhạc dừng chạy
        audio.onpause = function () {
            _this.isPlaying = false;
            btnPlay.classList.remove("playing");
            cdAnimate.pause();
        };

        // Khi tiến độ bài hát thay đổi
        audio.ontimeupdate = function () {
            const progressPercent = (audio.currentTime / audio.duration) * 100;
            progressValue.style.width = progressPercent + "%";
        };

        // Xử lý thời current time và thanh tiến trình
        audio.ontimeupdate = function () {
            songCurrentTime.textContent = _this.timeFormat(this.currentTime);
            const progressPercent = (this.currentTime / this.duration) * 100;
            progressValue.style.width = progressPercent + "%";
        };

        // Xử lý khi tua bài hát
        progressBar.onmousedown = function (e) {
            //   e.offsetX: là độ dài khi click tua
            //   this.offsetWidth: là độ dài của thanh bài hát
            audio.currentTime = (e.offsetX / this.offsetWidth) * audio.duration;
            _this.isHoldProgressBar = true;
        };

        // Xử lý vừa kéo vừa giữ khi tua
        progressBar.onmousemove = function (e) {
            if (_this.isHoldProgressBar) {
                audio.currentTime =
                    (e.offsetX / this.offsetWidth) * audio.duration;
            }
        };

        // Xử lý Next songs
        btnNext.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.nextSong();
            }
            audio.play();
        };

        // Xử lý Previous songs
        btnPrev.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.prevSong();
            }
            audio.play();
        };

        // Xử lý random songs
        btnRandom.onclick = function () {
            _this.isRandom = !_this.isRandom;
            songPlayedList.clear();
            if (_this.isRandom) songPlayedList.add(_this.currentIndex);
            btnRandom.classList.toggle("active", _this.isRandom);
        };

        // Xử lý repeat songs
        btnRepeat.onclick = function () {
            _this.isRepeat = !_this.isRepeat;
            btnRepeat.classList.toggle("active", _this.isRepeat);
        };

        // Xử lý next bài hát khi audio ended
        audio.onended = function () {
            if (_this.isRepeat) {
                audio.play();
            } else {
                btnNext.click();
            }
        };

        // Xử lý bật / tắt playlist
        btnList.onclick = function () {
            playlist.classList.add("openList");
            setTimeout(() => {
                _this.activeSong();
            }, 1000);
        };

        btnClose.onclick = function () {
            playlist.classList.remove("openList");
        };

        // Xử lý khi click songs
        playlistList.onclick = function (e) {
            const songNode = e.target.closest(".playlist__item:not(.active)");
            if (songNode) {
                _this.playbackAlbumId = null;
                songPlayedList.clear();
                _this.currentIndex = Number(songNode.dataset.index);
                if (_this.isRandom) {
                    songPlayedList.add(_this.currentIndex);
                }
                _this.loadCurrentSong();
                _this.activeSong();
                audio.play();
            }
        };

        // Xử lý nút volume
        volumeBtn.onclick = function () {
            _this.isMute = !_this.isMute;
            this.classList.toggle("active", _this.isMute);
            if (_this.isMute) audio.volume = 0;
            else audio.volume = _this.currentVolume;
        };

        // Xử lý thanh volume
        volumeBar.onmousedown = function (e) {
            if (_this.isHoldVolumeBar) {
                //   e.offsetX: là độ dài khi click tua
                //   this.offsetWidth: là độ dài của thanh bài hát
                if (e.offsetX >= 0 && e.offsetX <= this.offsetWidth) {
                    _this.currentVolume = (
                        e.offsetX / this.offsetWidth
                    ).toFixed(2);
                    audio.volume = _this.currentVolume;
                    volumeValue.style.width = audio.volume * 100 + "%";
                }
            }
            _this.isHoldVolumeBar = true;
        };

        volumeBar.onmousemove = function (e) {
            if (_this.isHoldVolumeBar) {
                if (e.offsetX >= 0 && e.offsetX <= this.offsetWidth) {
                    _this.currentVolume = (
                        e.offsetX / this.offsetWidth
                    ).toFixed(2);
                    audio.volume = _this.currentVolume;
                    volumeValue.style.width = audio.volume * 100 + "%";
                }
            }
        };

        audio.onvolumechange = function () {
            if (audio.volume === 0) {
                volumeMute.classList.add("active");
                volumeHigh.classList.remove("active");
                volumeLow.classList.remove("active");
                volumeValue.style.width = 0;
            } else if (audio.volume > 0 && audio.volume < 0.3) {
                volumeLow.classList.add("active");
                volumeHigh.classList.remove("active");
                volumeMute.classList.remove("active");
                volumeValue.style.width = this.volume * 100 + "%";
            } else {
                volumeHigh.classList.add("active");
                volumeLow.classList.remove("active");
                volumeMute.classList.remove("active");
                volumeValue.style.width = this.volume * 100 + "%";
            }
        };

        window.onmouseup = function () {
            // Đặt biến này để có thể vừa giữ vừa kéo được khi tua
            _this.isHoldProgressBar = false;
            _this.isHoldVolumeBar = false;
        };
    },

    start() {
        // Định nghĩa các thuộc tính cho Object
        this.defineProperties();

        //Lắng nghe / xử lý các sự kiện (DOM events)
        this.handleEvents();
        this.loadAlbums();
        this.handleAlbumEvents();

        // Tải thông tin bài hát đầu tiên vào UI khi chạy ứng dụng
        this.loadCurrentSong();

        // Render playlist
        this.render();
    },
};

app.start();
// Bật tắt Playlist

// NÚT CUỘN XUỐNG CUỐI PLAYLIST + ẨN KHI ĐÃ Ở DƯỚI
setTimeout(() => {
    const scrollBtn = document.querySelector('.scroll-to-bottom');
    const playlistContainer = document.querySelector('.playlist');
    const playlistList = document.querySelector('.playlist__list');

    if (!scrollBtn || !playlistList) return;

    // Click → cuộn mượt xuống cuối
    scrollBtn.addEventListener('click', () => {
        playlistList.scrollTo({
            top: playlistList.scrollHeight,
            behavior: 'smooth'
        });
    });

    // Tự động ẩn nút khi đã cuộn gần cuối (rất pro!)
    playlistList.addEventListener('scroll', () => {
        const isNearBottom = playlistList.scrollTop + playlistList.clientHeight >= playlistList.scrollHeight - 100;

        if (isNearBottom) {
            scrollBtn.classList.add('hidden');
        } else {
            scrollBtn.classList.remove('hidden');
        }
    });

    // Khi mở playlist → hiện nút và kiểm tra vị trí
    document.querySelector('.list-icon')?.addEventListener('click', () => {
        setTimeout(() => {
            scrollBtn.classList.remove('hidden');
            // Nếu đang ở trên cùng → hiện nút
            if (playlistList.scrollTop < 100) {
                scrollBtn.style.opacity = '0.8';
            }
        }, 600);
    });

}, 1000);

// BẤM VÀO "MY PLAYLIST" → CUỘN LÊN ĐẦU DANH SÁCH (SIÊU TIỆN!)
setTimeout(() => {
    const playlistTitle = document.querySelector('.playlist-title');
    const playlistList = document.querySelector('.playlist__list');

    if (!playlistTitle || !playlistList) return;

    playlistTitle.addEventListener('click', () => {
        playlistList.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Bonus: Tự động focus vào ô tìm kiếm luôn (rất pro)
        setTimeout(() => {
            document.getElementById('playlistSearch')?.focus();
        }, 300);
    });

}, 1000);

// ==================== SHUFFLE + REPEAT ====================
setTimeout(() => {
    const btnRepeat = $(".btn__repeat");
    const btnShuffle = $(".btn__shuffle");

    if (!btnRepeat || !btnShuffle) return;

    let repeatMode = 0; // 0: off | 1: repeat all | 2: repeat one

    // Cập nhật UI
    const updateUI = () => {
        // Repeat
        btnRepeat.classList.toggle("active", repeatMode > 0);
        btnRepeat.classList.toggle("repeat-one", repeatMode === 2);

        // Shuffle
        btnShuffle.classList.toggle("active", app.isRandom);
    };

    // Click Repeat
    btnRepeat.onclick = () => {
        repeatMode = (repeatMode + 1) % 3;
        app.isRepeat = repeatMode === 1;
        app.isRepeat1 = repeatMode === 2;

        // Tắt shuffle nếu bật repeat one
        if (repeatMode === 2 && app.isRandom) {
            app.isRandom = false;
        }
        updateUI();
    };

    // Click Shuffle
    btnShuffle.onclick = () => {
        app.isRandom = !app.isRandom;
        songPlayedList.clear();
        if (app.isRandom) songPlayedList.add(app.currentIndex);
        // Tắt repeat one nếu bật shuffle
        if (app.isRandom && repeatMode === 2) {
            repeatMode = 0;
        }
        updateUI();
    };

    // Khi hết bài → xử lý đúng chế độ
    audio.onended = () => {
        if (repeatMode === 2) {
            audio.currentTime = 0;
            audio.play();
        } else if (repeatMode === 1 || app.isRandom) {
            btnNext.click(); // Dùng click để kích hoạt logic next/random
        } else if (app.currentIndex === app.getPlaybackQueue().length - 1) {
            audio.pause();
        } else {
            btnNext.click();
        }
    };

    // Khởi động UI lần đầu
    updateUI();
}, 500);

// ==================== SLEEP TIMER ====================

setTimeout(() => {

    const sleepWrapper = document.querySelector('.sleep-wrapper');
    const regularBtn = document.querySelector('.regular-btn');
    const solidBtn = document.querySelector('.solid-btn');
    const sleepMenu = document.querySelector('.sleep-menu');
    const sleepOptions = document.querySelectorAll('.sleep-option');

    if (
        !sleepWrapper ||
        !regularBtn ||
        !solidBtn ||
        !sleepMenu
    ) {
        console.log('Không tìm thấy sleep timer');
        return;
    }

    let sleepTimer = null;

    // MỞ MENU
    function openMenu(e) {
        e.stopPropagation();
        sleepMenu.classList.toggle('show');
    }

    regularBtn.addEventListener('click', openMenu);
    solidBtn.addEventListener('click', openMenu);

    // CLICK NGOÀI → ĐÓNG

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.sleep-wrapper')) {
            sleepMenu.classList.remove('show');
        }
    });

    // CHỌN THỜI GIAN
    sleepOptions.forEach(btn => {

        btn.addEventListener('click', () => {
            const minutes = Number(btn.dataset.time);

            // Xóa timer cũ
            clearTimeout(sleepTimer);

            // Xóa selected cũ
            document.querySelectorAll('.sleep-option')
                .forEach(item => item.classList.remove('selected'));

            // TẮT HẸN GIỜ

            if (minutes === 0) {

                sleepTimer = null;

                // Đổi về regular
                sleepWrapper.classList.remove('sleep-active');

                // Ẩn menu
                sleepMenu.classList.remove('show');
                console.log('Đã tắt hẹn giờ');
                return;
            }

            // Highlight option
            btn.classList.add('selected');

            // Đổi sang solid
            sleepWrapper.classList.add('sleep-active');

            // TIMER
            sleepTimer = setTimeout(() => {

                // Dừng nhạc
                audio.pause();

                // Reset timer
                sleepTimer = null;

                // Đổi icon về regular
                sleepWrapper.classList.remove('sleep-active');

                // Xóa selected
                document.querySelectorAll('.sleep-option')
                    .forEach(item => item.classList.remove('selected'));

                // Đóng menu
                sleepMenu.classList.remove('show');
                console.log('Sleep timer finished');
            }, minutes * 60 * 1000);

            // Ẩn menu
            sleepMenu.classList.remove('show');
            console.log(`Sleep timer: ${minutes} phút`);
        });
    });
}, 500);

// ==================== MEDIA SESSION + NOW PLAYING FIX ====================
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audio');

    if (!audio) return;

    // MEDIA SESSION
    function updateMediaSession() {
        if (!('mediaSession' in navigator)) return;
        const song = app.currentSong;
        if (!song) return;
        const album = app.getPlaybackAlbum();

        // Metadata
        navigator.mediaSession.metadata = new MediaMetadata({
            title: song.name || 'Đang phát',
            artist: song.singer || 'Music Player',
            album: album ? album.title : 'My Playlist',

            artwork: [
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '96x96',
                    type: 'image/jpeg'
                },
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '192x192',
                    type: 'image/jpeg'
                },
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '512x512',
                    type: 'image/jpeg'
                }
            ]
        });

        // QUAN TRỌNG CHO ANDROID

        navigator.mediaSession.playbackState =
            audio.paused ? 'paused' : 'playing';

        // POSITION STATE
        if (
            'setPositionState' in navigator.mediaSession &&
            audio.duration
        ) {
            try {
                navigator.mediaSession.setPositionState({
                    duration: audio.duration,
                    playbackRate: audio.playbackRate,
                    position: audio.currentTime
                });
            } catch (e) {}
        }

        // ACTION HANDLERS

        navigator.mediaSession.setActionHandler('play', async () => {
            await audio.play();
        });

        navigator.mediaSession.setActionHandler('pause', () => {
            audio.pause();
        });

        navigator.mediaSession.setActionHandler('nexttrack', async () => {
            if (app.isRandom) {
                app.randomSong();
            } else {
                app.nextSong();
            }
            await audio.play();
            updateMediaSession();
            updateNowPlayingScreen();
        });

        navigator.mediaSession.setActionHandler('previoustrack', async () => {
            if (app.isRandom) {
                app.randomSong();
            } else {
                app.prevSong();
            }
            await audio.play();
            updateMediaSession();
            updateNowPlayingScreen();
        });

        // BỎ NÚT ±10s
        try {
            navigator.mediaSession.setActionHandler(
                'seekforward',
                null
            );
            navigator.mediaSession.setActionHandler(
                'seekbackward',
                null
            );
        } catch (e) {}
    }

    // NOW PLAYING
    function updateNowPlayingScreen() {
        const song = app.currentSong;
        if (!song) return;

        // Thumb
        document.querySelectorAll(
            '.now-playing-thumb, .cd-thumb, .now-playing img'
        ).forEach(img => {
            img.src = song.image || 'img/default.jpg';
            img.style.opacity = '1';
        });

        // Title
        document.querySelectorAll(
            '.now-playing-info h3, .song-name'
        ).forEach(el => {
            el.textContent = song.name;
        });

        // Singer
        document.querySelectorAll(
            '.now-playing-info p, .song-singer'
        ).forEach(el => {
            el.textContent = song.singer;
        });

    }

    // UPDATE REALTIME
    audio.addEventListener('play', () => {
        updateMediaSession();
    });

    audio.addEventListener('pause', () => {
        updateMediaSession();
    });

    audio.addEventListener('loadedmetadata', () => {
        updateMediaSession();
    });

    window.addEventListener('playbackcontextchange', () => {
        updateMediaSession();
        updateNowPlayingScreen();
    });

    audio.addEventListener('timeupdate', () => {
        if (
            'mediaSession' in navigator &&
            'setPositionState' in navigator.mediaSession &&
            audio.duration
        ) {
            try {

                navigator.mediaSession.setPositionState({
                    duration: audio.duration,
                    playbackRate: audio.playbackRate,
                    position: audio.currentTime
                });
            } catch (e) {}
        }
    });

    // OVERRIDE APP FUNCTIONS
    const originalNextSong = app.nextSong;
    const originalPrevSong = app.prevSong;
    const originalLoadSong = app.loadCurrentSong;

    // NEXT
    app.nextSong = function () {
        originalNextSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 100);
    };

    // PREV
    app.prevSong = function () {
        originalPrevSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 100);

    };

    // LOAD SONG
    app.loadCurrentSong = function () {
        originalLoadSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 200);
    };

    // OBSERVER FIX
    const observer = new MutationObserver(() => {
        if (
            document.querySelector(
                '.now-playing.active, .now-playing.show'
            )
        ) {
            updateNowPlayingScreen();
        }
    });

    document.querySelectorAll(
        '.now-playing, .tab-item'
    ).forEach(el => {
        observer.observe(el, {
            attributes: true,
            attributeFilter: ['class']
        });
    });

    // INIT
    updateMediaSession();
    updateNowPlayingScreen();
});
