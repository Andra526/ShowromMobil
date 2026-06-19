import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2, KeyRound } from 'lucide-react';
import { getUsers, createUser, updateUser, deleteUser, changePassword } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/FormFields';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/Misc';
import type { User, UserRole } from '@/types';

interface UserFormData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

interface PasswordFormData {
  newPassword: string;
  confirmPassword: string;
}

export default function ManageUsersPage() {
  const { user: currentUser } = useAuth();
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [passwordTargetUser, setPasswordTargetUser] = useState<User | null>(null);

  const { data: users = [], isLoading } = useQuery({ queryKey: ['users'], queryFn: getUsers });

  const userForm = useForm<UserFormData>();
  const passwordForm = useForm<PasswordFormData>();

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['users'] });

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      invalidate();
      showToast('User berhasil ditambahkan', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal menambahkan user', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<User> }) => updateUser(id, payload),
    onSuccess: () => {
      invalidate();
      showToast('User berhasil diperbarui', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal memperbarui user', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      invalidate();
      showToast('User berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus user', 'error'),
  });

  const passwordMutation = useMutation({
    mutationFn: ({ id, newPassword }: { id: string; newPassword: string }) => changePassword(id, newPassword),
    onSuccess: () => {
      showToast('Password berhasil diubah', 'success');
      setPasswordModalOpen(false);
      passwordForm.reset();
    },
    onError: () => showToast('Gagal mengubah password', 'error'),
  });

  function openCreateModal() {
    setEditingUser(null);
    userForm.reset({ name: '', email: '', password: '', role: 'staff' });
    setModalOpen(true);
  }

  function openEditModal(user: User) {
    setEditingUser(user);
    userForm.reset({ name: user.name, email: user.email, password: '', role: user.role });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingUser(null);
  }

  function onSubmitUser(data: UserFormData) {
    if (editingUser) {
      const payload: Partial<User> = { name: data.name, email: data.email, role: data.role };
      updateMutation.mutate({ id: editingUser.id, payload });
    } else {
      createMutation.mutate({ ...data, avatar: `https://i.pravatar.cc/150?u=${data.email}` });
    }
  }

  function openPasswordModal(user: User) {
    setPasswordTargetUser(user);
    passwordForm.reset({ newPassword: '', confirmPassword: '' });
    setPasswordModalOpen(true);
  }

  function onSubmitPassword(data: PasswordFormData) {
    if (data.newPassword !== data.confirmPassword) {
      showToast('Konfirmasi password tidak cocok', 'error');
      return;
    }
    if (passwordTargetUser) {
      passwordMutation.mutate({ id: passwordTargetUser.id, newPassword: data.newPassword });
    }
  }

  async function handleDelete(user: User) {
    if (user.id === currentUser?.id) {
      showToast('Anda tidak dapat menghapus akun Anda sendiri', 'warning');
      return;
    }
    const confirmed = await confirmAction('Hapus user ini?', `${user.name} akan dihapus secara permanen.`);
    if (confirmed) deleteMutation.mutate(user.id);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola User</h2>
          <p className="mt-1 text-sm text-steel-500">Kelola akun admin dan staff yang dapat mengakses dashboard.</p>
        </div>
        <Button size="sm" icon={<Plus size={15} />} onClick={openCreateModal}>
          Tambah User
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-carbon-700 bg-carbon-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-carbon-700 bg-carbon-700/30 text-xs uppercase tracking-wide text-steel-500">
            <tr>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon-700">
            {isLoading ? (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-steel-500">Memuat data...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={4} className="px-4 py-10"><EmptyState title="Belum ada user" /></td></tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-carbon-700/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="h-9 w-9 rounded-full object-cover" />
                      <span className="font-medium text-steel-100">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-steel-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <Badge tone={u.role === 'admin' ? 'info' : 'neutral'}>{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openPasswordModal(u)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Ganti Password">
                        <KeyRound size={15} />
                      </button>
                      <button onClick={() => openEditModal(u)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Edit">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(u)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400" aria-label="Hapus">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingUser ? 'Edit User' : 'Tambah User'} size="sm">
        <form onSubmit={userForm.handleSubmit(onSubmitUser)} className="space-y-4">
          <Input label="Nama Lengkap" {...userForm.register('name', { required: 'Wajib diisi' })} error={userForm.formState.errors.name?.message} />
          <Input label="Email" type="email" {...userForm.register('email', { required: 'Wajib diisi' })} error={userForm.formState.errors.email?.message} />
          {!editingUser && (
            <Input
              label="Password"
              type="password"
              {...userForm.register('password', { required: 'Wajib diisi', minLength: { value: 6, message: 'Minimal 6 karakter' } })}
              error={userForm.formState.errors.password?.message}
            />
          )}
          <Select label="Role" {...userForm.register('role')}>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </Select>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingUser ? 'Simpan' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={passwordModalOpen} onClose={() => setPasswordModalOpen(false)} title={`Ganti Password — ${passwordTargetUser?.name}`} size="sm">
        <form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className="space-y-4">
          <Input
            label="Password Baru"
            type="password"
            {...passwordForm.register('newPassword', { required: 'Wajib diisi', minLength: { value: 6, message: 'Minimal 6 karakter' } })}
            error={passwordForm.formState.errors.newPassword?.message}
          />
          <Input
            label="Konfirmasi Password Baru"
            type="password"
            {...passwordForm.register('confirmPassword', { required: 'Wajib diisi' })}
            error={passwordForm.formState.errors.confirmPassword?.message}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setPasswordModalOpen(false)}>Batal</Button>
            <Button type="submit" loading={passwordMutation.isPending}>Ubah Password</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
