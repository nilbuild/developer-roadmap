# Slice to Array Conversion

Convert a slice to a fixed-size array using `[N]T(slice)` (Go 1.20+). This copies the data.  
Go 1.17 earlier introduced the related conversion to an array pointer: `(*[N]T)(slice)`, which shares the underlying array.  

Both forms panic if the slice has fewer than N elements. Useful when array semantics or a fixed size guarantee is needed.

Visit the following resources to learn more:

- [@official@Go 1.17 Release Notes – Slice to Array Pointer](https://go.dev/doc/go1.17#language)
- [@official@Go 1.20 Release Notes – Slice to Array](https://go.dev/doc/go1.20#language)
- [@official@Go Spec – Conversions from slice to array or array pointer](https://go.dev/ref/spec#Conversions_from_slice_to_array_or_array_pointer)
- [@article@Slice Arrays Correctly](https://labex.io/tutorials/go-how-to-slice-arrays-correctly-418936)
- [@article@Go - Create Slice From Array - 3 Examples](https://www.tutorialkart.com/golang-tutorial/golang-create-slice-from-array/)