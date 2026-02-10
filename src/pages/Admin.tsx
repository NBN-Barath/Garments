import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Pencil, Trash2, Plus, LogOut, Eye, EyeOff } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

interface ProductForm {
  name: string;
  description: string;
  price: string;
  size: string;
  category: string;
  image_url: string;
}

const emptyForm: ProductForm = { name: "", description: "", price: "", size: "", category: "", image_url: "" };

const Admin = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!session,
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast({ title: "Login failed", description: error.message, variant: "destructive" });
    }
    setAuthLoading(false);
  };

  const handleSignUp = async () => {
    setAuthLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Account created", description: "You can now sign in." });
    }
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const uploadImage = async (file: File): Promise<string> => {
    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(fileName, file);
    if (error) throw error;
    const { data } = supabase.storage.from("product-images").getPublicUrl(fileName);
    return data.publicUrl;
  };

  const saveMutation = useMutation({
    mutationFn: async () => {
      let imageUrl = form.image_url;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }
      const payload = {
        name: form.name,
        description: form.description || null,
        price: parseFloat(form.price),
        size: form.size || null,
        category: form.category || null,
        image_url: imageUrl || null,
      };

      if (editingId) {
        const { error } = await supabase.from("products").update(payload).eq("id", editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products-featured"] });
      setForm(emptyForm);
      setEditingId(null);
      setImageFile(null);
      toast({ title: editingId ? "Product updated" : "Product added" });
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products-featured"] });
      toast({ title: "Product deleted" });
    },
  });

  const startEdit = (product: typeof products[0]) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || "",
      price: String(product.price),
      size: product.size || "",
      category: product.category || "",
      image_url: product.image_url || "",
    });
    setImageFile(null);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center pt-24"><div className="animate-pulse text-muted-foreground">Loading...</div></div>;
  }

  // Login screen
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-6">
        <div className="w-full max-w-md glass-card rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold gold-gradient-text">Admin Panel</h1>
            <p className="text-muted-foreground text-sm mt-2">Sign in to manage products</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted border-border"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-muted border-border pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <Button type="submit" variant="hero" className="w-full" disabled={authLoading}>
              {authLoading ? "Signing in..." : "Sign In"}
            </Button>
            <Button type="button" variant="ghost" className="w-full text-muted-foreground" onClick={handleSignUp} disabled={authLoading}>
              Create Account
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // Admin dashboard
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-display text-3xl font-bold gold-gradient-text">Product Management</h1>
            <p className="text-muted-foreground text-sm mt-1">{session.user.email}</p>
          </div>
          <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground">
            <LogOut size={18} className="mr-2" /> Sign Out
          </Button>
        </div>

        {/* Product Form */}
        <div className="glass-card rounded-lg p-6 mb-10">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Name *</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-muted border-border" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Price *</label>
              <Input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="bg-muted border-border" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Category</label>
              <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-muted border-border" placeholder="e.g., Suits, Shirts" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Size</label>
              <Input value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className="bg-muted border-border" placeholder="e.g., S, M, L, XL" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-muted-foreground mb-1 block">Description</label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-muted border-border" rows={3} />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Image Upload</label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="bg-muted border-border" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Or Image URL</label>
              <Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="bg-muted border-border" placeholder="https://..." />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" variant="hero" disabled={saveMutation.isPending}>
                <Plus size={16} className="mr-2" />
                {saveMutation.isPending ? "Saving..." : editingId ? "Update Product" : "Add Product"}
              </Button>
              {editingId && (
                <Button type="button" variant="ghost" className="text-muted-foreground" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Products Table */}
        <div className="glass-card rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Image</th>
                  <th className="text-left p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Name</th>
                  <th className="text-left p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Category</th>
                  <th className="text-left p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Price</th>
                  <th className="text-left p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Size</th>
                  <th className="text-right p-4 text-xs tracking-widest uppercase text-muted-foreground font-body">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground">No products yet. Add your first product above.</td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="w-12 h-12 rounded bg-muted overflow-hidden">
                          {product.image_url ? (
                            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">N/A</div>
                          )}
                        </div>
                      </td>
                      <td className="p-4 font-display font-semibold text-foreground">{product.name}</td>
                      <td className="p-4 text-muted-foreground text-sm">{product.category || "—"}</td>
                      <td className="p-4 text-primary font-semibold">${Number(product.price).toFixed(2)}</td>
                      <td className="p-4 text-muted-foreground text-sm">{product.size || "—"}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => startEdit(product)} className="text-muted-foreground hover:text-foreground">
                            <Pencil size={16} />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(product.id)} className="text-muted-foreground hover:text-destructive">
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
