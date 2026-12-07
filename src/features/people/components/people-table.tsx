import {
  IconDots,
  IconPencil,
  IconShieldMinus,
  IconShieldPlus,
  IconTrash,
  IconWorld,
} from "@tabler/icons-react";

import {
  Avatar,
  Badge,
  RoleBadge,
} from "@/components/ui-kit";
import { Button as ShadcnButton } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { User } from "@/lib/types";

export function PeopleTable({
  users,
  currentUserId,
  onViewPosts,
  onEdit,
  onToggleRole,
  onDelete,
}: {
  users: User[];
  currentUserId: string;
  onViewPosts: (member: User) => void;
  onEdit: (member: User) => void;
  onToggleRole: (member: User) => void;
  onDelete: (member: User) => void;
}) {
  return (
    <div className="overflow-hidden rounded-[1.35rem] border border-line bg-paper-raised">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-12 pl-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Member
            </TableHead>
            <TableHead className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Role
            </TableHead>
            <TableHead className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground md:table-cell">
              Interests
            </TableHead>
            <TableHead className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground lg:table-cell">
              Joined
            </TableHead>
            <TableHead className="w-14 pr-5 text-right font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((member) => (
            <TableRow key={member.id} className="hover:bg-paper">
              <TableCell className="py-4 pl-5">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink">
                      {member.name}
                      {member.id === currentUserId ? (
                        <span className="ml-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                          You
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">
                      {member.email}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <RoleBadge role={member.role} />
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <div className="flex flex-wrap items-center gap-1">
                  {member.interests.slice(0, 3).map((interest) => (
                    <Badge key={interest} tone="outline">
                      {interest}
                    </Badge>
                  ))}
                  {member.interests.length > 3 ? (
                    <Badge tone="neutral">
                      +{member.interests.length - 3}
                    </Badge>
                  ) : null}
                  {member.interests.length === 0 ? (
                    <span className="text-[11px] text-muted-foreground">
                      None yet
                    </span>
                  ) : null}
                </div>
              </TableCell>
              <TableCell className="hidden whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-muted-foreground lg:table-cell">
                {formatDate(member.createdAt)}
              </TableCell>
              <TableCell className="pr-5 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <ShadcnButton
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Actions for ${member.name}`}
                    >
                      <IconDots size={16} stroke={1.8} />
                    </ShadcnButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onViewPosts(member)}>
                      <IconWorld size={15} stroke={1.7} />
                      View public posts
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(member)}>
                      <IconPencil size={15} stroke={1.7} />
                      Edit member
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={member.id === currentUserId}
                      onClick={() => onToggleRole(member)}
                    >
                      {member.role === "Admin" ? (
                        <IconShieldMinus size={15} stroke={1.7} />
                      ) : (
                        <IconShieldPlus size={15} stroke={1.7} />
                      )}
                      {member.role === "Admin"
                        ? "Demote to User"
                        : "Promote to Admin"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      disabled={member.id === currentUserId}
                      onClick={() => onDelete(member)}
                    >
                      <IconTrash size={15} stroke={1.7} />
                      Delete member
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
