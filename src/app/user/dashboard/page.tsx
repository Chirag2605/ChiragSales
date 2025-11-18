'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Product } from '@/lib/definitions';
import { collection, query } from 'firebase/firestore';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Heart } from 'lucide-react';

export default function UserDashboardPage() {
  const firestore = useFirestore();
  const productsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'products')) : null),
    [firestore]
  );
  const { data: products, isLoading } = useCollection<Product>(productsQuery);

  return (
    <div className="flex-1">
      <main className="p-4 sm:p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Products</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Check out our latest collection.
          </p>
        </div>
        {isLoading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <AspectRatio ratio={4 / 3} className="bg-muted" />
                </CardHeader>
                <CardContent>
                  <div className="h-6 w-3/4 rounded bg-muted"></div>
                  <div className="mt-2 h-4 w-1/4 rounded bg-muted"></div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="h-10 w-24 rounded bg-muted"></div>
                  <div className="h-10 w-24 rounded bg-muted"></div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
        {!isLoading && products && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Card key={product.id} className="group relative">
                <CardHeader className="p-0">
                  <AspectRatio ratio={4 / 3}>
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        className="rounded-t-lg object-cover"
                        fill
                        data-ai-hint={product.imageHint}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-t-lg bg-muted">
                        <span className="text-sm text-muted-foreground">
                          No Image
                        </span>
                      </div>
                    )}
                  </AspectRatio>
                </CardHeader>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold">
                    <a href="#">
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product.name}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                   <p className="mt-2 text-lg font-bold">₹{product.price.toFixed(2)}</p>
                </CardContent>
                <CardFooter className="flex justify-between gap-2 p-4 pt-0">
                  <Button className="w-full">Add to Cart</Button>
                  <Button variant="secondary" className="w-full">Buy Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
         {!isLoading && !products?.length && (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm h-[400px]">
                <div className="flex flex-col items-center gap-1 text-center">
                    <h3 className="text-2xl font-bold tracking-tight">
                        No products yet
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Products added by the admin will show up here.
                    </p>
                </div>
            </div>
        )}
      </main>
    </div>
  );
}
