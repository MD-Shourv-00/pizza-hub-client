import CommonMenuDetails from "@/components/menuDetails/CommonMenuDetails";


export default async function MenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <CommonMenuDetails id = {id}/>
  );
}
