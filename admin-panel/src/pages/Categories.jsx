import { useEffect, useRef, useState } from "react";
import { Alert, Button, Card, Form, Spinner, Table } from "react-bootstrap";
import api, { HOST } from "../api";

export default function Categories() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [editing, setEditing] = useState(null); // edit ചെയ്യുന്ന category
  const [removeImg, setRemoveImg] = useState(false);

  const [msg, setMsg] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  const load = async () => {
    try {
      const res = await api.get("/categories");
      setItems(res.data);
    } catch {
      setMsg({ type: "danger", text: "Backend connect ചെയ്യാൻ പറ്റുന്നില്ല." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setName("");
    setFile(null);
    setPreview("");
    setEditing(null);
    setRemoveImg(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const onFile = (e) => {
    const f = e.target.files[0];
    setFile(f || null);
    setPreview(f ? URL.createObjectURL(f) : "");
  };

  const startEdit = (c) => {
    setEditing(c);
    setName(c.name);
    setFile(null);
    setPreview("");
    setRemoveImg(false);
    if (fileRef.current) fileRef.current.value = "";
    setMsg({ type: "", text: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "", text: "" });
    try {
      const fd = new FormData();
      fd.append("name", name);
      if (file) fd.append("image", file);
      if (editing && removeImg) fd.append("removeImage", "true");

      if (editing) await api.put(`/categories/${editing._id}`, fd);
      else await api.post("/categories", fd);

      setMsg({ type: "success", text: editing ? "Category updated" : "Category saved" });
      resetForm();
      load();
    } catch (err) {
      setMsg({ type: "danger", text: err.response?.data?.message || "Save ചെയ്യാൻ പറ്റിയില്ല" });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.name}"?`)) return;
    try {
      await api.delete(`/categories/${c._id}`);
      if (editing?._id === c._id) resetForm();
      setMsg({ type: "success", text: "Category deleted" });
      load();
    } catch (err) {
      setMsg({ type: "danger", text: err.response?.data?.message || "Delete ചെയ്യാൻ പറ്റിയില്ല" });
    }
  };

  return (
    <>
      <h3 className="mb-3">Categories</h3>

      {msg.text && (
        <Alert variant={msg.type} dismissible onClose={() => setMsg({ type: "", text: "" })}>
          {msg.text}
        </Alert>
      )}

      <Card className="shadow-sm mb-4">
        <Card.Body>
          <h5 className="mb-3">{editing ? `Edit Category: ${editing.name}` : "Add New Category"}</h5>
          <Form onSubmit={submit}>
            <div className="row g-3 align-items-end">
              <div className="col-md-5">
                <Form.Label>Category Name *</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} placeholder="Beaches, Hills..." required />
              </div>

              <div className="col-md-5">
                <Form.Label>Category Image (optional)</Form.Label>
                <Form.Control type="file" accept="image/*" ref={fileRef} onChange={onFile} />
              </div>

              <div className="col-md-2 d-flex align-items-center gap-2">
                {preview ? (
                  <img src={preview} alt="preview" className="thumb" />
                ) : editing?.image && !removeImg ? (
                  <img src={HOST + editing.image} alt="current" className="thumb" />
                ) : null}
              </div>
            </div>

            {editing?.image && !file && (
              <Form.Check
                className="mt-3"
                type="checkbox"
                label="നിലവിലെ image നീക്കം ചെയ്യുക"
                checked={removeImg}
                onChange={(e) => setRemoveImg(e.target.checked)}
              />
            )}

            <div className="mt-4 d-flex gap-2">
              <Button type="submit" variant="warning" className="text-white" disabled={saving}>
                {saving ? "Saving..." : editing ? "Update" : "Save"}
              </Button>
              {editing && (
                <Button variant="outline-secondary" onClick={resetForm}>Cancel</Button>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center p-5"><Spinner /></div>
          ) : (
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Category Name</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && (
                  <tr><td colSpan="4" className="text-center text-muted p-4">Categories ഒന്നുമില്ല</td></tr>
                )}
                {items.map((c, i) => (
                  <tr key={c._id}>
                    <td>{i + 1}</td>
                    <td>{c.image ? <img className="thumb" src={HOST + c.image} alt={c.name} /> : <div className="thumb" />}</td>
                    <td>{c.name}</td>
                    <td className="text-center text-nowrap">
                      <Button size="sm" variant="outline-primary" className="me-1" title="Edit" onClick={() => startEdit(c)}>✏️</Button>
                      <Button size="sm" variant="outline-danger" title="Delete" onClick={() => remove(c)}>🗑</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </>
  );
}