import CommonMenuDetails from "@/components/menuDetails/CommonMenuDetails";

type Props = {
  params: Promise<{id: string}>,
  searchParams: Promise<{
    orderBtn: boolean
  }>
}

export default async function MenuItemPage({ params, searchParams }: Props) {
  const { id } = await params
  const { orderBtn } = await searchParams


  return <CommonMenuDetails id={id} orderBtn={!!orderBtn} />
}
