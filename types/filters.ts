/**
 * Shared filter contract between the search page and the filter sidebar.
 */
export interface SearchFilters {
    types: {
        destinations: boolean;
        businesses: boolean;
        events: boolean;
    };
    rating: number[];
    location: string;
    dateRange: {
        from?: Date;
        to?: Date;
    };
}
