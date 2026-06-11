import { useState } from 'react';
import { LogIn, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useApp } from '@/context/AppContext';

export default function LoginModal() {
  const { state, dispatch } = useApp();
  const [name, setName] = useState('');
  const [open, setOpen] = useState(false);

  const handleLogin = () => {
    if (name.trim()) {
      dispatch({ type: 'LOGIN', payload: name.trim() });
      setOpen(false);
      setName('');
    }
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  if (state.isLoggedIn && state.studentName) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLogout}
        className="text-slate-500 hover:text-red-500 gap-1"
      >
        <LogOut className="h-4 w-4" />
        <span className="text-xs hidden sm:inline">خروج</span>
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:text-blue-600 gap-1"
        >
          <User className="h-4 w-4" />
          <span className="text-xs hidden sm:inline">تسجيل الدخول</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center font-heading text-xl">
            تسجيل الدخول
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name">اسم الطالب</Label>
            <Input
              id="name"
              placeholder="اكتب اسمك هنا..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="text-right"
            />
          </div>
          <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
            <LogIn className="h-4 w-4" />
            دخول
          </Button>
          <p className="text-xs text-center text-slate-500">
            لا تحتاج كلمة مرور - فقط اكتب اسمك للبدء
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
