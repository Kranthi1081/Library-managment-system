import { useLibrary } from '../context/LibraryContext';
import { BookOpen, Users, BookCheck, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const { books, members, checkouts } = useLibrary();

  const totalBooks = books.reduce((sum, book) => sum + book.totalCopies, 0);
  const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0);
  const activeCheckouts = checkouts.filter(c => c.status === 'active' || c.status === 'overdue').length;
  const overdueCheckouts = checkouts.filter(c => c.status === 'overdue').length;

  const stats = [
    {
      label: 'Total Books',
      value: totalBooks,
      icon: BookOpen,
      color: 'bg-blue-500',
    },
    {
      label: 'Available Books',
      value: availableBooks,
      icon: BookCheck,
      color: 'bg-green-500',
    },
    {
      label: 'Active Members',
      value: members.filter(m => m.status === 'active').length,
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      label: 'Overdue Returns',
      value: overdueCheckouts,
      icon: AlertCircle,
      color: 'bg-red-500',
    },
  ];

  const recentCheckouts = checkouts
    .filter(c => c.status !== 'returned')
    .slice(0, 5)
    .map(checkout => {
      const book = books.find(b => b.id === checkout.bookId);
      const member = members.find(m => m.id === checkout.memberId);
      return { checkout, book, member };
    });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to the Library Management System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Active Checkouts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentCheckouts.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No active checkouts
            </div>
          ) : (
            recentCheckouts.map(({ checkout, book, member }) => (
              <div key={checkout.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{book?.title}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Borrowed by: {member?.name}
                    </p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-gray-500">
                        Checkout: {checkout.checkoutDate}
                      </span>
                      <span className="text-xs text-gray-500">
                        Due: {checkout.dueDate}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      checkout.status === 'overdue'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {checkout.status === 'overdue' ? 'Overdue' : 'Active'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
