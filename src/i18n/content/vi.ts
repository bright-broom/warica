import type { Content } from './types';

export const vi: Content = {
  about: {
    title: 'WARICA | Chia tiền miễn phí, không quảng cáo, không đăng ký',
    description:
      'Giới thiệu WARICA, ứng dụng cho biết ai nợ ai sau chuyến đi hoặc bữa tối. Chia đều, theo tỷ lệ hoặc theo số tiền, theo dõi khoản đã trả và chia sẻ kết quả bằng liên kết.',
    heading: 'Ai nợ ai, và bao nhiêu?',
    lead: 'Chỉ cần ghi ai đã trả rồi thanh toán một lần vào cuối. Ứng dụng chia tiền miễn phí, không quảng cáo, không cần tài khoản.',
    start: 'Dùng trên trình duyệt',
    screenResult: 'Kết quả thanh toán dùng mũi tên cho biết ai trả cho ai bao nhiêu',
    screenPayment: 'Một khoản chi được chia theo tỷ lệ cho nhiều người',
    featuresTitle: 'Ứng dụng làm được gì',
    features: {
      settle: {
        title: 'Ít lượt chuyển hơn',
        body: 'Dù ai cũng từng trả tiền, ứng dụng vẫn bù trừ phần chênh lệch. Số lượt chuyển không bao giờ nhiều hơn số người trừ một.',
      },
      fair: {
        title: 'Công bằng cho mọi người',
        body: 'Bỏ qua người không uống, để ai đó trả phần nhiều hơn hoặc đặt số tiền chính xác. Chọn riêng cho từng khoản chi.',
      },
      exact: {
        title: 'Tổng luôn khớp',
        body: 'Phần lẻ được chia đến đơn vị cuối cùng, và bạn có thể kiểm tra phần của từng người.',
      },
      link: {
        title: 'Cùng ghi lại, không cần ứng dụng',
        body: 'Gửi liên kết và mọi người có thể thêm khoản chi trong trình duyệt. Bạn cũng có thể chỉ chia sẻ kết quả.',
      },
      paid: {
        title: 'Theo dõi khoản đã trả',
        body: 'Đánh dấu các lượt chuyển đã trả. Lượt chuyển của người khác không thay đổi.',
      },
      abroad: {
        title: 'Dùng được ở mọi nơi',
        body: 'Chọn trong hơn 60 loại tiền cho mỗi sự kiện. Ghi và tính được cả khi không có mạng. Khoản chi bằng loại tiền khác có thể quy đổi theo tỷ giá bạn nhập.',
      },
    },
    stepsTitle: 'Ba bước',
    steps: {
      members: 'Thêm tên mọi người',
      payments: 'Ghi từng khoản chi ngay khi trả',
      send: 'Xem kết quả và gửi cho bạn bè',
    },
    privacyTitle: 'Trên thiết bị của bạn cho đến khi chia sẻ',
    privacyBody:
      'Tên và số tiền không được gửi đến máy chủ WARICA cho đến khi bạn dùng “Cùng ghi lại”. Những sự kiện đó được lưu ở dạng mã hóa nên chúng tôi không đọc được, và bị xóa sau 90 ngày kể từ lần thay đổi cuối.',
    endTitle: 'Hãy thử với hóa đơn tiếp theo',
  },
  support: {
    title: 'Câu hỏi thường gặp và hỗ trợ | WARICA',
    description:
      'Giải đáp về cách dùng WARICA, nơi lưu dữ liệu, liên kết chia sẻ, loại tiền và cách liên hệ.',
    questions: {
      price: {
        q: 'Có mất phí hay cần tài khoản không?',
        a: 'Không. Cũng không có quảng cáo hay mua hàng trong ứng dụng.',
      },
      friends: {
        q: 'Bạn bè tôi có cần ứng dụng không?',
        a: 'Không. Gửi liên kết từ “Cùng ghi lại” và họ có thể thêm khoản chi trong trình duyệt. Một người cũng có thể ghi lại tất cả rồi gửi kết quả dưới dạng văn bản hoặc liên kết.',
      },
      link: {
        q: 'Liên kết chia sẻ chứa những gì?',
        a: 'Tên sự kiện, tổng tiền, số người, số khoản chi và ai nợ ai. Không có chi tiết từng khoản chi. Bất kỳ ai có liên kết đều xem được, nên hãy cẩn thận khi gửi. Nội dung nằm ngay trong liên kết và không được gửi đến máy chủ của WARICA khi mở.',
      },
      data: {
        q: 'Dữ liệu của tôi được lưu ở đâu?',
        a: 'Trên thiết bị của bạn. Chỉ những sự kiện bạn dùng “Cùng ghi lại” mới được mã hóa và lưu thêm trên máy chủ của chúng tôi, đồng thời được giữ giống nhau trên các thiết bị tham gia. Dữ liệu bị xóa khỏi máy chủ sau 90 ngày kể từ lần thay đổi cuối, hoặc khi bạn kết thúc chia sẻ cho mọi người.',
      },
      split: {
        q: 'Một người có thể trả nhiều hơn người khác không?',
        a: 'Có. Trong “Cách chia”, hãy chọn tỷ lệ hoặc đặt số tiền. Khi đặt số tiền, những người để trống chia đều phần còn lại.',
      },
      currency: {
        q: 'Tôi có thể dùng loại tiền khác không?',
        a: 'Mỗi sự kiện chọn được một loại tiền. Hãy chọn ở màn hình Thành viên trước khi ghi khoản chi. Khoản chi bằng loại tiền khác có thể quy đổi theo tỷ giá bạn nhập.',
      },
      next: {
        q: 'Lần gặp sau tôi dùng thế nào?',
        a: 'Mở “Sự kiện” ở trên cùng và chọn “Bắt đầu với cùng thành viên”. Sự kiện hiện tại vẫn nằm trong danh sách. Mũi tên tròn ở trên cùng chỉ xóa các khoản chi của sự kiện hiện tại.',
      },
      send: {
        q: 'Tôi có thể gửi tiền từ ứng dụng không?',
        a: 'WARICA không chuyển tiền. Hãy tự gửi bằng ứng dụng thanh toán hoặc chuyển khoản. Với sự kiện dùng yên Nhật, bạn có thể đính kèm liên kết yêu cầu PayPay vào kết quả.',
      },
    },
    contact: 'Liên hệ',
    contactBody:
      'Hãy báo lỗi hoặc góp ý tại GitHub Issues. Đây là nơi công khai, vì vậy đừng ghi thông tin cá nhân như tên hay số tiền.',
    contactLink: 'Mở GitHub Issues',
  },
  privacy: {
    title: 'Chính sách quyền riêng tư | WARICA',
    lead: 'WARICA hoạt động mà không cần tài khoản. Nội dung bạn nhập được lưu trên thiết bị của bạn. Chỉ những sự kiện bạn dùng “Cùng ghi lại” mới được lưu trên máy chủ của chúng tôi, ở dạng mã hóa.',
    heading: 'Cách xử lý dữ liệu',
    sections: {
      collect: {
        title: '1. Dữ liệu chúng tôi thu thập',
        body: 'Ứng dụng không cần tài khoản hay đăng nhập và không thu thập địa chỉ email, vị trí, mã định danh quảng cáo hay nhật ký sử dụng. Khi bạn dùng “Cùng ghi lại”, chúng tôi lưu nội dung nêu ở mục 2 dưới dạng mã hóa. Khóa mã hóa chỉ có trong liên kết mời và không bao giờ được gửi đến máy chủ, vì vậy nhà phát triển không thể đọc nội dung.',
      },
      storage: {
        title: '2. Nơi lưu dữ liệu',
        body: 'Tên sự kiện, tên thành viên, khoản chi và liên kết PayPay được lưu trên thiết bị của bạn. Chỉ với những sự kiện bạn dùng “Cùng ghi lại”, tên sự kiện, tên thành viên, loại tiền, khoản chi và các khoản đã trả mới được mã hóa và lưu trên máy chủ của Cloudflare, Inc. (không gồm liên kết PayPay). Bất kỳ ai có liên kết mời đều xem và sửa được. Địa chỉ IP của bạn, được gửi đến máy chủ trong mỗi lần kết nối, chỉ dùng để ngăn lạm dụng và không được WARICA lưu lại.',
      },
      external: {
        title: '3. Dịch vụ khác',
        body: 'Liên kết chia sẻ chứa tên sự kiện, tổng tiền, số người, số khoản chi và ai nợ ai. Nội dung nằm sau dấu “#” trong liên kết và không được gửi đến máy chủ của chúng tôi khi mở. Bất kỳ ai có liên kết đều xem được. Việc chia sẻ kết quả hoặc mở liên kết PayPay chỉ đưa bạn đến menu chia sẻ của thiết bị, ứng dụng khác hoặc trình duyệt khi bạn chạm vào. Các dịch vụ đó tuân theo chính sách quyền riêng tư riêng.',
      },
      remove: {
        title: '4. Xóa dữ liệu',
        body: 'Bạn có thể xóa mọi thứ đã lưu trên thiết bị bất cứ lúc nào bằng cách xóa trong ứng dụng hoặc gỡ ứng dụng. Nội dung trên máy chủ bị xóa ngay khi bạn chọn “Kết thúc cho mọi người”, nếu không thì sau 90 ngày kể từ lần thay đổi cuối. Gỡ ứng dụng không xóa ngay nội dung này. Các bản đã đến thiết bị của người khác vẫn còn ở đó.',
      },
    },
  },
  guide: {
    step: 'Hướng dẫn',
    example: 'Ví dụ: {event} ({members})',
    paidBy: '{name} trả',
    byAll: 'Chia cho tất cả',
    bySome: 'Chia cho {names}',
    transfers: 'Kết quả: số lượt chuyển: {count}',
    start: 'Chia tiền của bạn',
  },
  guides: {
    ryokou: {
      title: 'Cách chia chi phí du lịch khi ai cũng từng trả tiền',
      description:
        'Bạn đặt khách sạn, một người bạn trả tiền xe. Cách thanh toán cả chuyến đi một lần vào cuối, kèm ví dụ cụ thể.',
      lead: 'Khi đi du lịch, mỗi người trả một thứ: khách sạn, đi lại, ăn uống. Thay vì trả lại nhau từng lần, hãy ghi lại và thanh toán phần chênh lệch một lần vào cuối. Như vậy ít lượt chuyển và ít tính toán hơn.',
      event: 'Chuyến đi hai ngày',
      people: {
        a: 'Lan',
        b: 'Minh',
        c: 'Nam',
        d: 'Hoa',
      },
      memos: {
        stay: 'Khách sạn',
        car: 'Thuê xe',
        drinks: 'Đồ uống bữa tối',
        lunch: 'Bữa trưa ngày thứ hai',
      },
      note: 'Hoa không uống nên không tính vào “Đồ uống bữa tối”.',
      sections: {
        first: {
          title: 'Ba bước',
          body: '1. Khi ai đó trả tiền, hãy ghi ai trả, bao nhiêu, cho việc gì và cho những ai.\n2. Sau chuyến đi, lấy số tiền mỗi người đã trả trừ đi phần của họ. Ai dương thì nhận lại tiền; ai âm thì còn nợ.\n3. Người âm trả cho người dương đến khi mọi người đều về 0. Với n người, không bao giờ cần quá n − 1 lượt chuyển.',
        },
        second: {
          title: 'Tránh tranh cãi',
          body: 'Đừng tính những người không tham gia vào khoản chi. Làm ngay lúc ghi sẽ chắc chắn hơn là sửa lại sau.\nGiữ hóa đơn đến khi thanh toán xong để dễ kiểm tra số tiền.',
        },
      },
    },
    nomikai: {
      title: 'Cách chia tiền khi có người không uống',
      description:
        'Có người không uống, có người đến muộn. Cách chia một buổi tối công bằng bằng cách tách đồ ăn, đồ uống và chỗ thứ hai.',
      lead: 'Chia đều thì thiệt cho người không uống hoặc đến muộn. Hãy tách đồ ăn với đồ uống, chỗ đầu với chỗ thứ hai, rồi chỉ chia mỗi phần cho những người tham gia. Khi đó số tiền rất dễ giải thích.',
      event: 'Buổi tối đi chơi',
      people: {
        a: 'Mai',
        b: 'Hoa',
        c: 'Minh',
        d: 'Thảo',
      },
      memos: {
        food: 'Đồ ăn ở nhà hàng',
        drinks: 'Đồ uống ở nhà hàng',
        second: 'Quán thứ hai',
      },
      note: 'Hoa không uống, còn Thảo đến từ quán thứ hai.',
      sections: {
        first: {
          title: 'Cách tách',
          body: 'Chia đồ ăn cho những người ăn và đồ uống cho những người uống. Dù chỉ có một hóa đơn, ghi thành hai khoản chi vẫn cho cùng kết quả.\nCoi quán thứ hai là một khoản chi riêng cho những người đi tiếp.',
        },
        second: {
          title: 'Đỡ vất vả cho người tổ chức',
          body: 'Hãy nói cách chia trước khi có hóa đơn, sau đó sẽ không phải giải thích.\nGửi kết quả ngay trong ngày. Càng để lâu càng khó nhắc.',
        },
      },
    },
    keisha: {
      title: 'Chia tiền theo tỷ lệ khi có người trả nhiều hơn',
      description:
        'Sếp trả nhiều hơn, người mới trả ít hơn. Cách chia hóa đơn theo tỷ lệ, kèm ví dụ cụ thể.',
      lead: 'Khi thu nhập hoặc vị trí khác nhau, chia theo tỷ lệ có thể công bằng hơn chia đều. Hãy thống nhất tỷ lệ trước, và cùng một quy tắc sẽ dùng được dù tổng tiền là bao nhiêu.',
      event: 'Bữa tối chào mừng',
      people: {
        a: 'Trưởng phòng',
        b: 'Đàn chị',
        c: 'Đồng nghiệp',
        d: 'Người mới',
      },
      memos: {
        dinner: 'Bữa tối',
      },
      note: 'Tỷ lệ là trưởng phòng 3, đàn chị 2, đồng nghiệp 2, người mới 1. Đàn chị đã trả hóa đơn.',
      sections: {
        first: {
          title: 'Tính theo tỷ lệ',
          body: '1. Cho mỗi người một con số. Nếu phân vân, dùng 2 cho phần bình thường, 3 cho phần lớn hơn và 1 cho phần nhỏ hơn.\n2. Chia tổng tiền cho tổng các con số.\n3. Nhân với con số của từng người. Thống nhất trước ai nhận phần lẻ.',
        },
        second: {
          title: 'Hoặc cố định một vài số tiền',
          body: 'Bạn cũng có thể cố định số tiền của một người và chia đều phần còn lại. Lấy tổng trừ đi số tiền cố định rồi chia cho số người còn lại.\nTrong WARICA, bạn có thể chọn một trong hai cách cho từng khoản chi.',
        },
      },
    },
    hasuu: {
      title: 'Cách chia hóa đơn không chia hết',
      description:
        'Ai trả phần lẻ? Các cách xử lý số tiền không chia hết và cách kiểm tra tổng có đúng không.',
      lead: 'Chia 10,00 cho ba người thì mỗi người 3,33 và còn dư 0,01. Tuy nhỏ nhưng nếu bỏ qua thì tổng sẽ không khớp. Hãy thống nhất cách xử lý, và bạn chỉ cần tính một lần.',
      event: 'Quán cà phê',
      people: {
        a: 'Lan',
        b: 'Minh',
        c: 'Nam',
      },
      memos: {
        cake: 'Bánh ngọt',
      },
      note: 'Phần lẻ được phân theo thứ tự thêm vào, nên Lan trả thêm một đơn vị.',
      sections: {
        first: {
          title: 'Ba cách thường dùng',
          body: 'Phân phần lẻ: một số người trả thêm một đơn vị. Tổng luôn khớp. WARICA làm theo cách này.\nNgười trả chịu: làm tròn xuống cho mọi người, người đã trả chịu phần còn lại.\nLàm tròn lên: tiện hơn khi thu tiền mặt. Hãy thống nhất trước phần dư sẽ làm gì.',
        },
        second: {
          title: 'Kiểm tra kết quả',
          body: 'Cộng “đã trả trừ phần chia” của mọi người, kết quả luôn bằng 0. Nếu không, có phần lẻ bị sót ở đâu đó.',
        },
      },
    },
  },
};
