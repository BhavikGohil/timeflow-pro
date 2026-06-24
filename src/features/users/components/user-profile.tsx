import { User } from "@prisma/client";

interface UserProfileProps {
  user: User;
}

export function UserProfile({
  user,
}: UserProfileProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          {`${user.firstName} ${user.lastName}`}
        </h2>

        <p className="text-muted-foreground">
          {user.email}
        </p>
      </div>
    </div>
  );
}