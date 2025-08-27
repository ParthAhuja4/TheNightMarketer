import { memo } from "react";

function UserCard({ user, onClick }) {
  return (
    <button
      onClick={() => onClick(user)}
      aria-label={`Open details for ${user.first_name} ${user.last_name}`}
      className="bg-white dark:bg-neutral-900 rounded-2xl p-4 shadow border dark:border-neutral-800 text-left hover:shadow-lg transition w-full"
    >
      <div className="flex items-center gap-4">
        <img
          src={user.avatar}
          alt={`${user.first_name} ${user.last_name}`}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold">
            {user.first_name} {user.last_name}
          </div>
          <div className="text-sm text-neutral-500 dark:text-neutral-400">
            {user.email}
          </div>
        </div>
      </div>
    </button>
  );
}

export default memo(UserCard);
