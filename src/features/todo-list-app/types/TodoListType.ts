export type ListProps = {
    name: string,
    status: boolean,
    objectId: string,
    onClick: () => void
}

export type Lists = {
    [key: string]: Pick<ListProps, 'name' | 'status' | 'objectId'>
}