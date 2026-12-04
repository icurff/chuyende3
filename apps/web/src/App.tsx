import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoProvider } from './data/DemoProvider';
import { Shell } from './components/Shell';
import { Booking } from './pages/Booking';
import { Lookup } from './pages/Lookup';
import { Reception } from './pages/Reception';
import { RequestDetail } from './components/RequestDetail';
import { Empty } from './components/ui';
export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Bỏ qua menu, đến nội dung
      </a>
      <DemoProvider>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Navigate to="/dat-lich" replace />} />
            <Route path="/dat-lich" element={<Booking />} />
            <Route path="/tra-cuu" element={<Lookup />} />
            <Route path="/yeu-cau/:id" element={<RequestDetail key="patient" />} />
            <Route path="/tiep-nhan" element={<Reception />} />
            <Route path="/tiep-nhan/:id" element={<RequestDetail staff key="staff" />} />
            <Route
              path="*"
              element={
                <Empty title="Không tìm thấy trang">
                  Đường dẫn không có trong bản concept. Quay lại để tiếp tục.
                </Empty>
              }
            />
          </Route>
        </Routes>
      </DemoProvider>
    </BrowserRouter>
  );
}
