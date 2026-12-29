type HeaderProps = {
  onAddUser: () => void;
};

export default function Header({ onAddUser }: HeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-green-950 text-center mb-8">
        GoRest Users
      </h1>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onAddUser}
          className="bg-green-950 text-white px-5 py-2 rounded-lg hover:bg-green-800 cursor-pointer"
        >
          + Add User
        </button>
      </div>
    </div>
  );
}
