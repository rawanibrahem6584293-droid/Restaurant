export interface ItemListResponse {
    id: number;
    name: String;
    category: CategoryListResponse;
}


export interface CategoryListResponse {
    id: number;
    label: String;
}
