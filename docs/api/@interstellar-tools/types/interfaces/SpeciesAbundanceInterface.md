[Documentation](../../../index.md) / [@interstellar-tools/types](../index.md) /
SpeciesAbundanceInterface

# Interface: SpeciesAbundanceInterface

Defined in:
[observations.ts:417](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L417)

A **chemical species**, and how much of it there is.

## Properties

### abundance?

```ts
abundance?: ObservedType<
  | DexInterface
| FractionInterface>;
```

Defined in:
[observations.ts:421](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L421)

How much, as a share or in dex.

---

### detectedOnly?

```ts
detectedOnly?: boolean;
```

Defined in:
[observations.ts:423](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L423)

`true` when it's detected without an amount.

---

### method?

```ts
method?: string;
```

Defined in:
[observations.ts:425](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L425)

How, such as `'transmission spectroscopy'`.

---

### species

```ts
species: string;
```

Defined in:
[observations.ts:419](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L419)

A formula or name, such as `'N2'`, `'CH4'`, `'H2O'` or `'Na'`.
