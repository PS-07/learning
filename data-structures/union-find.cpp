#include <bits/stdc++.h>
using namespace std;

class UF {
private: 
    int size;
    vector<int> parent;

public:
    UF(int n) {
        size = n;
        // +ve value: parent index
        // -ve value: root node and size of the component
        parent = vector<int>(size, -1);
    }
    
    int ds_find(int x) {
        if(parent[x] < 0)
            return x;
        return parent[x] = ds_find(parent[x]); // path compression
    }
    
    bool ds_union(int x, int y) {
        int px = ds_find(x);
        int py = ds_find(y);

        if(px == py)
            return false;

        // -ve sizes: keep the larger component as the parent
        if (parent[px] > parent[py]) 
            swap(px, py);

        parent[px] += parent[py];
        parent[py] = px;
        return true;
    }

    int no_of_ds() {
        int c = 0;
        for(int i = 0; i < size; i++) {
            if(parent[i] < 0)
                c++;
        }
        return c;
    }
    
    int largest_ds() {
        int ans = 0;
        for(int i = 0; i < size; i++) {
            if(parent[i] < 0)
                ans = max(ans, abs(parent[i]));
        }
        return ans;
    }
    
    void print_parent() {
        for(int i = 0; i < size; i++)
            cout<<parent[i]<<" ";
        cout<<endl;
    }
};

int main() {
    UF uf(5);

    uf.ds_union(1, 2);
    uf.ds_union(0, 1);
    uf.ds_union(2, 0);
    uf.ds_union(3, 4);

    uf.print_parent();
    cout<<"Components: "<<uf.no_of_ds()<<"\n";
    cout<<"Largest size: "<<uf.largest_ds()<<"\n";

    return 0;
}

/*
Dry run (n = 5):
Init:          parent = [-1, -1, -1, -1, -1]
union(1, 2):   parent = [-1, -2,  1, -1, -1]   // {1, 2} rooted at 1, size 2
union(0, 1):   parent = [ 1, -3,  1, -1, -1]   // swap -> {0, 1, 2} rooted at 1, size 3
union(2, 0):   parent = [ 1, -3,  1, -1, -1]   // already in component 1, no-op
union(3, 4):   parent = [ 1, -3,  1, -2,  3]   // {3, 4} rooted at 3, size 2

no_of_ds()   -> 2
largest_ds() -> 3
*/