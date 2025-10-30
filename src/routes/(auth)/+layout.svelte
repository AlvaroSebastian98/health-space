<script>
	import '../../css/app.css';

	let { children } = $props();
</script>

<div class="flex justify-center items-center bg-gray-50 h-[100vh] w-[100vw]">
	<div class="flex flex-col items-center gap-8 p-8 pt-[150px]
							h-[720px] w-[734px] bg-white rounded-lg shadow-lg border border-gray-200">
		{@render children()}
	</div>
</div>