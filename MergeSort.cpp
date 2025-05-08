template<class Type>
void unorderedLinkedList<Type>::
divideList(nodeType<Type> *first1, nodeType<Type> *&first2)
{
    nodeType<Type> *middle;   // will end up pointing to the end of the 1st half
    nodeType<Type> *current;  // will advance twice as fast

    // 1) Empty or single‐node list: nothing to split
    if (first1 == nullptr)
        first2 = nullptr;
    else if (first1->link == nullptr)
        first2 = nullptr;
    else
    {
        // 2) Initialize pointers
        middle  = first1;            // start "middle" at head
        current = first1->link;      // "current" one step ahead

        // advance current two steps, middle one step
        if (current != nullptr)
            current = current->link;

        // 3) Loop until current runs out
        while (current != nullptr)
        {
            middle  = middle->link;         // move one step
            current = current->link;        // move one step
            if (current != nullptr)
                current = current->link;    // move second step
        }

        // 4) Cut the list in two:
        first2 = middle->link;  // second half starts here
        middle->link = nullptr; // terminate first half
    }
}
template<class Type>
nodeType<Type>* unorderedLinkedList<Type>::
mergeList(nodeType<Type>* first1, nodeType<Type>* first2)
{
    nodeType<Type> *newHead;    // head of merged result
    nodeType<Type> *lastSmall;  // tail of growing merged list

    // 1) If either list is empty, return the other
    if (first1 == nullptr)
        return first2;
    else if (first2 == nullptr)
        return first1;

    // 2) Pick the smaller front element to start
    if (first1->info < first2->info) {
        newHead= first1;     
        first1 = first1->link;
    }
    else {
        newHead = first2;
        first2 = first2->link;
    }
    lastSmall = newHead;

    // 3) Repeatedly link the smaller node onto lastSmall
    while (first1 != nullptr && first2 != nullptr)
    {
        if (first1->info < first2->info) {
            lastSmall->link = first1;
            first1 = first1->link;
        }
        else {
            lastSmall->link = first2;
            first2 = first2->link;
        }
        lastSmall = lastSmall->link;
    }

    // 4) Append any remaining nodes
    if (first1 == nullptr)
        lastSmall->link = first2;
    else
        lastSmall->link = first1;

    return newHead;
}


ttemplate <class Type>
void unorderedLinkedList<Type>::
recMergeSort(nodeType<Type>* &head)
{
    nodeType<Type> *otherHead;  

    // 1) Base case: empty or single-node list is already sorted
    if (head != nullptr && head->link != nullptr)
    {
        // 2) Split into two halves
        divideList(head, otherHead);

        // 3) Recursively sort each half
        recMergeSort(head);
        recMergeSort(otherHead);

        // 4) Merge the two sorted halves
        head = mergeList(head, otherHead);
    }
    // if head==nullptr or head->link==nullptr, do nothing
}
template <class Type>
void unorderedLinkedList<Type>::mergeSort()
{
    // 1) Sort the entire list
    recMergeSort(first);

    // 2) Fix up the 'last' pointer
    if (first == nullptr)
        last = nullptr;     // list is empty
    else {
        last = first;
        while (last->link != nullptr)
            last = last->link;
    }
}
