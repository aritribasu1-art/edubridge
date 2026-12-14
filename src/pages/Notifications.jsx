
import { useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  BriefcaseBusiness,
  CreditCard,
  CheckCircle,
  Trash2
} from 'lucide-react';

function Notifications() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [notifications, setNotifications] = useState(() =>
    JSON.parse(
      localStorage.getItem('edubridge_notifications') || '[]'
    )
  );

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';
  const isTeacher = currentUser?.role === 'teacher';

  const myNotifications = notifications.filter(
    (item) =>
      item.userId === String(currentUser?.id) ||
      (isAdmin && item.userRole === 'admin')
  );

  const unreadCount = myNotifications.filter(
    (item) => !item.read
  ).length;

  const saveNotifications = (updated) => {
    setNotifications(updated);

    localStorage.setItem(
      'edubridge_notifications',
      JSON.stringify(updated)
    );
  };

  const markAsRead = (notificationId) => {
    const updated = notifications.map((item) =>
      item.id === notificationId
        ? { ...item, read: true }
        : item
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((item) => {
      const belongsToUser =
        item.userId === String(currentUser?.id) ||
        (isAdmin && item.userRole === 'admin');

      return belongsToUser
        ? { ...item, read: true }
        : item;
    });

    saveNotifications(updated);
  };

  const deleteNotification = (notificationId) => {
    const updated = notifications.filter(
      (item) => item.id !== notificationId
    );

    saveNotifications(updated);
  };

  const clearAllNotifications = () => {
    if (!window.confirm('Delete all your notifications?')) {
      return;
    }

    const updated = notifications.filter(
      (item) =>
        item.userId !== String(currentUser?.id) &&
        !(isAdmin && item.userRole === 'admin')
    );

    saveNotifications(updated);
  };

  if (!currentUser || (!isAdmin && !isStudent && !isTeacher)) {
    return (
      <div className="page-container">
        <h2>Please log in to view notifications.</h2>
      </div>
    );
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'assignment':
        return <BookOpen size={22} />;
      case 'session':
        return <CalendarDays size={22} />;
      case 'internship':
        return <BriefcaseBusiness size={22} />;
      case 'subscription':
        return <CreditCard size={22} />;
      default:
        return <Bell size={22} />;
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <Bell size={32} />
        <h1>Notifications</h1>
        <p>Stay updated with your EduBridge activities.</p>
      </div>

      <div className="dashboard-card">
        <h2>My Notifications</h2>

        <p>
          Unread Notifications: <strong>{unreadCount}</strong>
        </p>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCircle size={16} /> Mark All as Read
        </button>

        <button
          type="button"
          onClick={clearAllNotifications}
          disabled={myNotifications.length === 0}
        >
          <Trash2 size={16} /> Clear All
        </button>
      </div>

      {myNotifications.length === 0 ? (
        <div className="dashboard-card">
          <Bell size={30} />
          <h3>No Notifications Yet</h3>
          <p>You're all caught up! New updates will appear here.</p>
        </div>
      ) : (
        myNotifications.map((item) => (
          <div
            className="dashboard-card"
            key={item.id}
            style={{
              borderLeft: item.read
                ? '4px solid #cccccc'
                : '4px solid #6c63ff'
            }}
          >
            <div>
              {getNotificationIcon(item.type)}

              <span>
                {item.read ? 'Read' : 'New'}
              </span>
            </div>

            <h3>{item.title}</h3>

            <p>{item.message}</p>

            <p>
              {item.createdAt
                ? new Date(item.createdAt).toLocaleString('en-IN')
                : 'Date unavailable'}
            </p>

            {!item.read && (
              <button
                type="button"
                onClick={() => markAsRead(item.id)}
              >
                Mark as Read
              </button>
            )}

            <button
              type="button"
              onClick={() => deleteNotification(item.id)}
            >
              <Trash2 size={15} /> Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;
