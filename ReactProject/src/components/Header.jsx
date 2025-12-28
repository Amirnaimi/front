import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Header() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'خطای ناشناخته');
        console.error('خطا در دریافت کاربران:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);
  return (
    <header className="header">
      <div className="container">
        <div className="header_wrapper_content">
          <img src="/images/svg/logo .png" alt="header logo" className="header_content_image" />
          <ul className="header_menu_list">
            <li className="header-menu_list_item">Destinations</li>
            <li className="header-menu_list_item">Packages</li>
          </ul>
        </div>

        <div className="header_wrapper_search">
          <ul className="header_menu_search">
            <li className="header_menu_search_item">Destination</li>
            <li className="header_menu_search_item">Date</li>
            <a className="header_menu_search_button">
              <img src="/images/svg/logo search.png" alt="search logo" />
            </a>
          </ul>
        </div>

        <div className="header_wrapper_buttons">
          <a className="header_button">Help</a>
          <img src="/images/svg/logo help.png" alt="help logo" className="login_logo" />
          <a className="header_button">Login</a>
        </div>
        <div style={{ margin: '20px', color: 'white', textAlign: 'center' }}>
          {loading && <p>در حال بارگذاری کاربران...</p>}
          {error && <p style={{ color: 'red' }}>خطا: {error}</p>}
          {!loading && !error && users.length > 0 && (
            <p>تعداد کاربران دریافت شد: {users.length} نفر</p>
          )}
        </div>
      </div>
    </header>
  );
}