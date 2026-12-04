# Healthcare Portal — Chuyên đề 3

Hồ sơ môn Quản lý dự án với Agile/Scrum của nhóm 9 người. Cấu trúc được sắp xếp lại ngày **03/12/2026** để tách tài liệu hiện hành, lịch sử và bản demo chạy được.

## Mở nhanh

| Cần làm gì? | Mở ở đâu? |
|---|---|
| Xem concept ngay trên GitHub | [Gallery giao diện](docs/implementation/CONCEPT-GALLERY.md) |
| Xem concept React mới, chạy giao diện | [Ứng dụng React/Vite](apps/web/README.md) |
| Nhận việc Vibe Coding cho 3 người | [Phân công triển khai](docs/team/VIBE-CODING-3-DEVELOPERS.md) |
| Xem backend đề xuất và hợp đồng API | [Express + PostgreSQL](docs/implementation/BACKEND-PROPOSAL.md) |
| Xem PRD, User Stories và backlog trước Vibe Coding | [Product Requirements v0.2](docs/product-requirements/README.md) |
| Xem quy tắc thiết kế chung | [DESIGN.md v1.2](docs/design-prototype/DESIGN.md) |
| Chạy prototype trên máy | [Hướng dẫn demo](prototype/README.md), mở `prototype/Mo-Demo.cmd` |
| Xem kết quả Research & Discovery | [Mục lục research](docs/research-discovery/README.md) |
| Tuyển người và chuẩn bị phỏng vấn thật | [Bộ kiểm chứng nhu cầu](docs/research-discovery/validation/2026-12-02/README.md) |
| Chuẩn bị báo cáo phần design/prototype | [Mục lục thiết kế](docs/design-prototype/README.md) và [nghiệm thu](docs/design-prototype/reviews/COMPLETION-2026-12-01.md) |
| Tìm phân công và tài liệu nhóm | [Team](docs/team/README.md) |
| Tra vị trí mới của các file cũ | [Bản đồ project](docs/PROJECT-MAP.md) |

## Cấu trúc

```text
chuyende3/
├── README.md
├── apps/web/                  # Frontend React + TypeScript + Vite
├── prototype/                 # Bản HTML demo chạy được
├── docs/
│   ├── PROJECT-MAP.md         # Hướng dẫn và bảng vị trí cũ/mới
│   ├── research-discovery/
│   │   ├── inputs/            # 7 tài liệu đầu vào lịch sử
│   │   ├── findings/          # 6 tài liệu tổng hợp research
│   │   └── validation/        # Bộ chuẩn bị kiểm chứng nhu cầu theo ngày
│   ├── design-prototype/
│   │   ├── DESIGN.md          # Quy tắc thiết kế hiện hành
│   │   ├── reviews/           # Nghiệm thu, review và nhật ký
│   │   ├── evidence/          # Snapshot và bằng chứng kiểm tra
│   │   └── archive/           # Tài nguyên xuất cũ
│   ├── implementation/        # Hướng dẫn Vibe Coding, backend và kiểm tra concept
│   ├── product-requirements/  # PRD, rules, stories, backlog, dữ liệu kiểm tra
│   │   └── reviews/           # Báo cáo review yêu cầu
│   └── team/                 # Tài liệu phối hợp nhóm
├── .agents/skills/            # Skills và tài nguyên đi kèm
└── .github/ISSUE_TEMPLATE/    # Mẫu góp ý
```

## Trạng thái hiện tại

- **04/12/2026:** đã bắt đầu frontend React trong apps/web; 12 unit test + 15 browser test qua trên Chrome ở desktop/tablet/mobile. Đây là concept tương tác, chưa nghiệm thu toàn bộ PRD. Xem [báo cáo](docs/implementation/CONCEPT-REVIEW-2026-12-04.md). Lượt triển khai hiện tại chia cho 3 người, bạn phụ trách QA/sửa lỗi; không thay số thành viên học phần.

- Prototype có 6 màn desktop, 6 màn mobile và bảng thành phần; bản local có báo cáo kiểm tra riêng. Bản HTML được giữ làm tham chiếu. Từ 04/12 đã có [concept React/Vite mới](apps/web/README.md), vẫn dùng dữ liệu mô phỏng và chưa có backend.
- PRD v0.2 đã review logic, gồm 16 stories/64 AC. Các AC mới chưa được nghiệm thu trên phần mềm; không dùng kết quả prototype cũ để tự gán Done.
- Nhóm chưa tiếp cận người tham gia nghiên cứu; tài liệu research và thiết kế chưa chứng minh nhu cầu thị trường. Bộ validation đang ở giai đoạn chuẩn bị.
- Trong lần kiểm tra 01/12, preview hosted stitched.dev trả 502. Hướng dẫn local là phương án demo; không tuyên bố lỗi máy chủ đã được sửa.

Project Stitch: https://stitch.google.com/projects/17731225245642953956.

## Quy ước làm việc

Đặt tài liệu đúng giai đoạn trong `docs/`; bản review vào `reviews/`, tài nguyên xuất cũ vào `archive/`, bằng chứng có ngày vào `evidence/`. Không dùng snapshot cũ như bản giao diện đang chạy. Giữ nguyên cấu trúc `.agents/skills/` để công cụ tìm được skills.

Các file cá nhân, tài liệu đồ án khác và file khôi phục Word được giữ **chỉ trên máy** trong `local-only/`, được `.gitignore` loại khỏi repository. Không đưa dữ liệu người tham gia/bệnh nhân, khóa API hoặc bản ghi thô lên GitHub.

Góp ý bằng [mẫu issue thiết kế](.github/ISSUE_TEMPLATE/design-review.md), kèm màn/tài liệu, bước tái hiện, điều mong đợi và bằng chứng dùng dữ liệu giả. Người phụ trách tổng hợp thay đổi trước khi tích hợp.