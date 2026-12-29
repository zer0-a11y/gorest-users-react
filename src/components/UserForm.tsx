import type { User } from "../types/user";
import { createUser, updateUser } from "../api/users";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const userSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Invalid email"),
  gender: z.enum(["male", "female"]),
  status: z.enum(["active", "inactive"]),
});

type UserFormData = z.infer<typeof userSchema>;

type UserFormProps = {
  onClose: () => void;
  onCreated: (user: User) => void;
  user?: User;
};

export default function UserForm({ onClose, onCreated, user }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      gender: user?.gender === "female" ? "female" : "male",
      status: user?.status === "inactive" ? "inactive" : "active",
    },
  });

  const onSubmit = async (data: UserFormData) => {
    try {
      const savedUser = user
        ? await updateUser(user.id, data)
        : await createUser(data);

      onCreated(savedUser);
      onClose();
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : String(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Name</label>
        <input
          {...register("name")}
          className="w-full border rounded-lg p-2"
          placeholder="Full name"
        />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>
      </div>

      <div>
        <label>Email</label>
        <input
          {...register("email")}
          className="w-full border rounded-lg p-2"
          placeholder="Email"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div>
        <label>Gender</label>
        <select
          {...register("gender")}
          className="w-full border rounded-lg p-2"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div>
        <label>Status</label>
        <select
          {...register("status")}
          className="w-full border rounded-lg p-2"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="border px-4 py-2 rounded-lg"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="bg-green-950 text-white px-4 py-2 rounded-lg"
        >
          Save
        </button>
      </div>
    </form>
  );
}
