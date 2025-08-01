// app/api/format-json/route.js

export async function POST(req) {
  try {
    const data = await req.json();

    const structured = {
      name: data.name || "",
      location: data.location || "",
      phone: data.phone || ""
    };

    if (data.details) {
      const detailParts = data.details.split(',');
      detailParts.forEach(part => {
        const [key, value] = part.split(':').map(s => s.trim());
        if (key && value) {
          structured[key.toLowerCase()] = isNaN(value) ? value : Number(value);
        }
      });
    }

    return Response.json({ structured });
  } catch (error) {
    return Response.json({ error: 'Invalid input format' }, { status: 400 });
  }
}
