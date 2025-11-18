export async function fetchPhotos(page = 1, limit = 20){
    const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    if (!res.ok) throw Error("Fail to fetch photos");
    return res.json();
};

export async function fetchPhotoById(id: string){
    const res = await fetch(`https://picsum.photos/id/${id}/info`);
    if (!res.ok) throw Error("Fail to fetch photo details");
    return res.json();
}