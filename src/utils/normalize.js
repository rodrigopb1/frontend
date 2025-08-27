export function normalizeProperty(item) {
  const id = item.idProperty ?? item.IdProperty ?? item._id ?? item.id ?? item.Id;
  const name = item.name ?? item.Name;
  const address = item.address ?? item.Address;
  const price = item.price ?? item.Price ?? 0;
  const year = item.year ?? item.Year;
  const codeInternal = item.codeInternal ?? item.CodeInternal;

const imgs = item.images ?? item.Images ?? [];
const previewImage = imgs.length > 0
  ? (imgs[0].url ?? imgs[0].Url ?? imgs[0].file ?? imgs[0].File)
  : null;

  return { id, name, address, price, year, codeInternal, previewImage, raw: item };
}

export function normalizeDetail(item) {
  const ownerRaw = item.owner ?? item.Owner ?? {};
  const owner = {
    name: ownerRaw.name ?? ownerRaw.Name,
    address: ownerRaw.address ?? ownerRaw.Address,
    photo: ownerRaw.photo ?? ownerRaw.Photo,
    birthday: ownerRaw.birthday ?? ownerRaw.Birthday,
  };
  const imgs = item.images ?? item.Images ?? [];
  const images = imgs.map(img => ({ url: img.url ?? img.Url ?? img.file ?? img.File, enabled: img.enabled ?? img.Enabled ?? true }));
  const base = normalizeProperty(item);
  return { ...base, owner, images, traces: item.traces ?? item.Traces ?? [] };
}
