import {notFound} from 'next/navigation';

// Catch-all: any path not produced by the section/item routes is a 404.
export default function CatchAll() {
  notFound();
}
