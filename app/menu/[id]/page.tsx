import CommonMenuDetails from "@/components/menuDetails/CommonMenuDetails"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{
    orderBtn: boolean
  }>
}

export default async function MenuItemPage({ params }: Props) {
  const { id } = await params

  return <CommonMenuDetails id={id} />
}
